import { describe, it } from "node:test";
import assert from "node:assert/strict";

const BASE_URL = "http://localhost:5000";
const CLIENT_URL = "http://localhost:8080";

describe("Professional QA & Security Hardening Test Suite", () => {
  // =========================================================================
  // 1. EMAIL VALIDATION & UNIQUENESS TESTS
  // =========================================================================
  describe("1. Email Format & Uniqueness Protection", () => {
    it("rejects malformed emails missing TLD or domain", async () => {
      const invalidEmails = [
        "talharehman2567@gmail",       // Missing .com
        "plainaddress",                 // No @ or domain
        "@missinguser.com",             // No username
        "user@.com.my",                 // Invalid domain dot
        "user@example",                 // No TLD
      ];

      for (const email of invalidEmails) {
        const res = await fetch(`${CLIENT_URL}/api/v1/auth/check-email?email=${encodeURIComponent(email)}`);
        const json = await res.json();
        const data = json.data || json;
        assert.equal(data.valid, false, `Expected ${email} to be marked invalid`);
        assert.ok(data.message.includes("Invalid email format"), `Expected error message for ${email}`);
      }
    });

    it("accepts strictly valid academic and standard emails", async () => {
      const validEmails = [
        "student@cui.edu.pk",
        "talha.rehman@fast.nu.edu.pk",
        "test.candidate.2026@gmail.com",
      ];

      for (const email of validEmails) {
        const res = await fetch(`${CLIENT_URL}/api/v1/auth/check-email?email=${encodeURIComponent(email)}`);
        const json = await res.json();
        const data = json.data || json;
        assert.equal(data.valid, true, `Expected ${email} to be valid`);
      }
    });

    it("detects existing registered emails and flags them as non-unique", async () => {
      const res = await fetch(`${CLIENT_URL}/api/v1/auth/check-email?email=talha.demo@cui.edu.pk`);
      const json = await res.json();
      const data = json.data || json;
      assert.equal(data.valid, true);
      assert.equal(data.isUnique, false);
      assert.ok(data.message.includes("already registered"));
    });
  });

  // =========================================================================
  // 2. SQL INJECTION (SQLi) IMMUNITY TESTS
  // =========================================================================
  describe("2. SQL Injection Attack Resistance", () => {
    const sqliPayloads = [
      "' OR '1'='1",
      "' OR 1=1 --",
      "admin'--",
      "'; DROP TABLE profiles; --",
      "1' UNION SELECT null, username, password FROM auth.users--",
      "' OR ''='",
      "\\'; DROP TABLE questions; --",
    ];

    it("sanitizes and rejects SQL injection strings in check-email", async () => {
      for (const payload of sqliPayloads) {
        const res = await fetch(`${CLIENT_URL}/api/v1/auth/check-email?email=${encodeURIComponent(payload)}`);
        const json = await res.json();
        const data = json.data || json;
        // Should safely be recognized as invalid email format, never crashing or executing SQL
        assert.equal(data.valid, false, `SQLi payload '${payload}' must be invalid`);
      }
    });

    it("safely handles SQL injection attempts in battle room lookup without database corruption", async () => {
      for (const payload of sqliPayloads) {
        const res = await fetch(`${BASE_URL}/api/v1/battles/${encodeURIComponent(payload)}`, {
          headers: { "x-demo-bypass": "true" },
        });
        // Must return safe 404 or 400, never 500 or exposing database internals
        assert.ok([400, 404].includes(res.status), `Expected 400 or 404 for SQLi payload in URL, got ${res.status}`);
        const json = await res.json();
        assert.ok(!JSON.stringify(json).includes("syntax error"), "SQL syntax error leaked to client!");
      }
    });

    it("verifies public database tables still exist and are healthy after SQLi attempts", async () => {
      const res = await fetch(`${BASE_URL}/api/v1/blueprint`);
      assert.equal(res.status, 200);
      const json = await res.json();
      assert.ok(json.blueprint?.competencies?.length > 0, "Database tables must be healthy and intact");
    });
  });

  // =========================================================================
  // 3. WRONG CREDENTIALS & AUTHENTICATION BOUNDARY TESTS
  // =========================================================================
  describe("3. Authentication Security & Credentials Handling", () => {
    it("rejects unauthorized access to /api/v1/me with 401", async () => {
      const res = await fetch(`${BASE_URL}/api/v1/me`);
      assert.equal(res.status, 401);
      const json = await res.json();
      assert.equal(json.error?.code || json.code, "UNAUTHORIZED");
    });

    it("rejects forged or corrupted JWT Bearer tokens with 401", async () => {
      const res = await fetch(`${BASE_URL}/api/v1/me`, {
        headers: {
          Authorization: "Bearer forged.header.signature12345",
        },
      });
      assert.equal(res.status, 401);
    });

    it("allows authenticated access with demo bypass header", async () => {
      const res = await fetch(`${BASE_URL}/api/v1/me`, {
        headers: {
          "x-demo-bypass": "true",
        },
      });
      assert.equal(res.status, 200);
      const json = await res.json();
      assert.equal(json.profile?.roomCode, "CUI-2026");
    });

    it("rejects DELETE /api/v1/me when unauthenticated or using demo bypass", async () => {
      const unauthRes = await fetch(`${BASE_URL}/api/v1/me`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: "Password123", confirmText: "DELETE" }),
      });
      assert.equal(unauthRes.status, 401);

      const demoRes = await fetch(`${BASE_URL}/api/v1/me`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "x-demo-bypass": "true",
        },
        body: JSON.stringify({ password: "Password123", confirmText: "DELETE" }),
      });
      assert.equal(demoRes.status, 401);
    });

    it("blocks unauthenticated IDOR access to legacy /api/profile and /api/attempts", async () => {
      const profileRes = await fetch(`${CLIENT_URL}/api/profile?userId=00000000-0000-0000-0000-000000000000`);
      assert.equal(profileRes.status, 401);

      const attemptsRes = await fetch(`${CLIENT_URL}/api/attempts?userId=00000000-0000-0000-0000-000000000000`);
      assert.equal(attemptsRes.status, 401);

      const serverProfileRes = await fetch(`${BASE_URL}/api/profile?userId=00000000-0000-0000-0000-000000000000`);
      assert.equal(serverProfileRes.status, 401);
    });

    it("rejects CORS requests from untrusted third-party origins", async () => {
      const res = await fetch(`${BASE_URL}/health/live`, {
        headers: { Origin: "https://evil-attacker.example.com" },
      });
      assert.equal(res.status, 500);
      assert.equal(res.headers.get("access-control-allow-origin"), null);
    });
  });

  // =========================================================================
  // 4. MALFORMED REQUESTS & EDGE CASES
  // =========================================================================
  describe("4. Edge Cases & Boundary Handling", () => {
    it("handles invalid question UUID lookups with typed 404", async () => {
      const res = await fetch(`${BASE_URL}/api/v1/content/questions/00000000-0000-0000-0000-000000000099`);
      assert.equal(res.status, 404);
      const json = await res.json();
      assert.ok(json.error?.message?.includes("not found"));
    });

    it("handles unexpected HTTP methods gracefully", async () => {
      const res = await fetch(`${BASE_URL}/api/v1/blueprint`, { method: "DELETE" });
      assert.equal(res.status, 404);
    });

    it("rate limiter responds with standard headers", async () => {
      const res = await fetch(`${BASE_URL}/health/live`);
      assert.equal(res.status, 200);
      assert.ok(res.headers.get("x-ratelimit-limit"), "Rate limit header missing");
    });
  });
});
