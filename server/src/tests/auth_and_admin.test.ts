import { describe, it } from "node:test";
import assert from "node:assert/strict";

const BASE_URL = process.env.TEST_BASE_URL || "http://localhost:5000";
const CLIENT_URL = process.env.TEST_CLIENT_URL || "http://localhost:8080";
const SUPABASE_URL = process.env.TEST_SUPABASE_URL || "http://127.0.0.1:54321";
const ANON_KEY =
  process.env.SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0";
const SERVICE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImV4cCI6MTk4MzgxMjk5Nn0.EGIM96RAZx35lJzdJsyH-qQwv8Hdp7fsn3W0YpN81IU";
const ADMIN_PASSKEY = process.env.ADMIN_PASSKEY || "NSCT-ADMIN-2026";

describe("Express /auth (Email OTP + Google OAuth) & Super Admin Console Suite", () => {
  // =========================================================================
  // 1. EXPRESS /auth ROUTES (OTP, GOOGLE OAUTH, /auth/me)
  // =========================================================================
  describe("1. Express /auth Email OTP & Google OAuth", () => {
    it("POST /auth/send-otp rejects invalid emails and triggers OTP for valid emails", async () => {
      const badRes = await fetch(`${BASE_URL}/auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "not-an-email" }),
      });
      assert.equal(badRes.status, 400);

      const testEmail = `otp.user.${Date.now()}@cui.edu.pk`;
      const okRes = await fetch(`${BASE_URL}/auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: testEmail }),
      });
      assert.equal(okRes.status, 200);
      const okJson = await okRes.json();
      assert.equal(okJson.success, true);
      assert.equal(okJson.email, testEmail);

      // Clean up temporary OTP user created by signInWithOtp
      const listRes = await fetch(`${SUPABASE_URL}/auth/v1/admin/users`, {
        headers: { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}` },
      });
      if (listRes.ok) {
        const listJson = await listRes.json();
        const found = (listJson.users || []).find((u: any) => u.email === testEmail);
        if (found?.id) {
          await fetch(`${SUPABASE_URL}/auth/v1/admin/users/${found.id}`, {
            method: "DELETE",
            headers: { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}` },
          });
        }
      }
    });

    it("POST /auth/verify-otp validates 6-digit token format and rejects invalid OTP", async () => {
      const badFmtRes = await fetch(`${BASE_URL}/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "student@cui.edu.pk", token: "123" }),
      });
      assert.equal(badFmtRes.status, 400);

      const wrongOtpRes = await fetch(`${BASE_URL}/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "student@cui.edu.pk", token: "000000" }),
      });
      assert.equal(wrongOtpRes.status, 401);
    });

    it("GET /auth/google returns Supabase Google OAuth URL with redirectTo", async () => {
      const res = await fetch(`${BASE_URL}/auth/google`);
      assert.equal(res.status, 200);
      const json = await res.json();
      assert.equal(json.success, true);
      assert.equal(json.provider, "google");
      assert.ok(typeof json.url === "string" && json.url.includes("provider=google"));
      assert.ok(json.url.includes("redirect_to="));
    });

    it("GET /auth/callback validates code query parameter and rejects forged code", async () => {
      const missingRes = await fetch(`${BASE_URL}/auth/callback`);
      assert.equal(missingRes.status, 400);

      const badCodeRes = await fetch(`${BASE_URL}/auth/callback?code=forged-oauth-code`);
      assert.equal(badCodeRes.status, 401);
    });

    it("GET /auth/me enforces Bearer JWT strictly and returns req.user", async () => {
      // Unauthenticated -> 401
      const noAuth = await fetch(`${BASE_URL}/auth/me`);
      assert.equal(noAuth.status, 401);

      // Demo bypass rejected -> 401
      const demoBypass = await fetch(`${BASE_URL}/auth/me`, {
        headers: { "x-demo-bypass": "true" },
      });
      assert.equal(demoBypass.status, 401);

      // Create temporary Supabase user & sign in to get valid Bearer JWT
      const email = `authme.${Date.now()}@cui.edu.pk`;
      const password = "AuthMePass123";
      const createRes = await fetch(`${SUPABASE_URL}/auth/v1/admin/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SERVICE_KEY,
          Authorization: `Bearer ${SERVICE_KEY}`,
        },
        body: JSON.stringify({ email, password, email_confirm: true }),
      });
      const created = await createRes.json();
      assert.ok(created.id);

      try {
        const signInRes = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
          method: "POST",
          headers: { "Content-Type": "application/json", apikey: ANON_KEY },
          body: JSON.stringify({ email, password }),
        });
        const session = await signInRes.json();
        assert.ok(session.access_token);

        const meRes = await fetch(`${BASE_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${session.access_token}` },
        });
        assert.equal(meRes.status, 200);
        const meJson = await meRes.json();
        assert.equal(meJson.success, true);
        assert.equal(meJson.user?.email, email);
        assert.equal(meJson.user?.authUserId, created.id);
      } finally {
        await fetch(`${SUPABASE_URL}/auth/v1/admin/users/${created.id}`, {
          method: "DELETE",
          headers: { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}` },
        });
      }
    });
  });

  // =========================================================================
  // 2. SUPER ADMIN DASHBOARD API (/api/v1/admin)
  // =========================================================================
  describe("2. Super Admin Isolation, User Creation & Deletion", () => {
    it("blocks unauthenticated and demo access to /api/v1/admin/*", async () => {
      const unauth = await fetch(`${BASE_URL}/api/v1/admin/users`);
      assert.equal(unauth.status, 401);

      const demo = await fetch(`${BASE_URL}/api/v1/admin/users`, {
        headers: { "x-demo-bypass": "true" },
      });
      assert.equal(demo.status, 401);

      const badKey = await fetch(`${BASE_URL}/api/v1/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passkey: "WRONG-PASSKEY" }),
      });
      assert.equal(badKey.status, 401);
    });

    it("rejects regular student JWT on /api/v1/admin/* with 403 Forbidden", async () => {
      const email = `regular.student.${Date.now()}@cui.edu.pk`;
      const password = "StudentPass123";
      const createRes = await fetch(`${SUPABASE_URL}/auth/v1/admin/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SERVICE_KEY,
          Authorization: `Bearer ${SERVICE_KEY}`,
        },
        body: JSON.stringify({ email, password, email_confirm: true, app_metadata: { role: "student" } }),
      });
      const created = await createRes.json();
      assert.ok(created.id);

      try {
        const signInRes = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
          method: "POST",
          headers: { "Content-Type": "application/json", apikey: ANON_KEY },
          body: JSON.stringify({ email, password }),
        });
        const session = await signInRes.json();

        const adminRes = await fetch(`${BASE_URL}/api/v1/admin/users`, {
          headers: { Authorization: `Bearer ${session.access_token}` },
        });
        assert.equal(adminRes.status, 403);
      } finally {
        await fetch(`${SUPABASE_URL}/auth/v1/admin/users/${created.id}`, {
          method: "DELETE",
          headers: { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}` },
        });
      }
    });

    it("allows Super Admin login, audience listing, user creation, role update, and permanent deletion", async () => {
      // 1. Login as Super Admin
      const loginRes = await fetch(`${BASE_URL}/api/v1/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passkey: ADMIN_PASSKEY }),
      });
      assert.equal(loginRes.status, 200);
      const loginJson = await loginRes.json();
      assert.ok(loginJson.adminToken);
      const adminToken = loginJson.adminToken;

      // 2. Overview telemetry
      const ovRes = await fetch(`${BASE_URL}/api/v1/admin/overview`, {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      assert.equal(ovRes.status, 200);
      const ovJson = await ovRes.json();
      assert.ok(typeof ovJson.metrics?.totalAuthUsers === "number");
      assert.ok(Array.isArray(ovJson.universityDistribution));

      // 3. Create new student user as Super Admin
      const targetEmail = `admin.created.${Date.now()}@fast.nu.edu.pk`;
      const createRes = await fetch(`${BASE_URL}/api/v1/admin/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          displayName: "Admin Created Student",
          email: targetEmail,
          password: "CreatedPass123",
          university: "FAST-NUCES",
          uniPrefix: "FAST",
          semester: "6th Semester",
          role: "student",
        }),
      });
      assert.equal(createRes.status, 201);
      const createJson = await createRes.json();
      const createdId = createJson.user?.id;
      assert.ok(createdId);
      assert.ok(createJson.user?.roomCode?.startsWith("FAST-"));

      // 4. Verify created user appears in audience search
      const searchRes = await fetch(
        `${BASE_URL}/api/v1/admin/users?search=${encodeURIComponent(targetEmail)}`,
        { headers: { Authorization: `Bearer ${adminToken}` } }
      );
      assert.equal(searchRes.status, 200);
      const searchJson = await searchRes.json();
      assert.ok(searchJson.users.some((u: any) => u.id === createdId));

      // 5. Promote user to super_admin
      const roleRes = await fetch(`${BASE_URL}/api/v1/admin/users/${createdId}/role`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ role: "super_admin" }),
      });
      assert.equal(roleRes.status, 200);
      const roleJson = await roleRes.json();
      assert.equal(roleJson.role, "super_admin");

      // 6. Delete user as Super Admin
      const delRes = await fetch(`${BASE_URL}/api/v1/admin/users/${createdId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      assert.equal(delRes.status, 200);

      // 7. Confirm user is purged from Supabase Auth
      const lookupRes = await fetch(`${SUPABASE_URL}/auth/v1/admin/users/${createdId}`, {
        headers: { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}` },
      });
      assert.equal(lookupRes.status, 404);
    });

    it("serves separated /admin frontend page with HTTP 200", async () => {
      const res = await fetch(`${CLIENT_URL}/admin`);
      assert.equal(res.status, 200);
    });
  });
});
