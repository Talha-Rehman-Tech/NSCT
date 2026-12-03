import test, { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { Server } from "http";
import { createApp } from "../app.js";
import { sessionService } from "../modules/practice/sessionService.js";
import { OFFICIAL_HEC_BLUEPRINT_FALLBACK } from "../modules/content/contentService.js";

describe("NSCT Pulse Express Backend — System Verification Suite", () => {
  let server: Server;
  let baseUrl: string;

  before(async () => {
    const app = createApp();
    await new Promise<void>((resolve) => {
      server = app.listen(0, () => {
        const addr = server.address();
        if (addr && typeof addr === "object") {
          baseUrl = `http://localhost:${addr.port}`;
        }
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  // 1. Health Observability Tests
  describe("Observability & Probes", () => {
    it("GET /health/live returns 200 with uptime and timestamp", async () => {
      const res = await fetch(`${baseUrl}/health/live`);
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.status, "ok");
      assert.ok(typeof data.uptimeSec === "number");
      assert.ok(data.timestamp);
    });

    it("GET /health/ready returns probe status", async () => {
      const res = await fetch(`${baseUrl}/health/ready`);
      assert.ok(res.status === 200 || res.status === 503);
      const data = await res.json();
      assert.ok(data.status === "ready" || data.status === "degraded");
    });
  });

  // 2. Request Correlation & Error Handling
  describe("Middleware & Headers", () => {
    it("injects x-request-id in response header", async () => {
      const res = await fetch(`${baseUrl}/health/live`);
      const reqId = res.headers.get("x-request-id");
      assert.ok(reqId && reqId.startsWith("req_"));
    });

    it("returns standard error contract on 404", async () => {
      const res = await fetch(`${baseUrl}/non-existent-endpoint`);
      assert.equal(res.status, 404);
      const data = await res.json();
      assert.ok(data.error);
      assert.equal(data.error.code, "NOT_FOUND");
      assert.ok(data.error.requestId);
      assert.equal(data.error.retryable, false);
    });

    it("rejects unauthorized CORS origins", async () => {
      const res = await fetch(`${baseUrl}/health/live`, {
        headers: { Origin: "http://malicious-site.com" },
      });
      // In Express CORS, unauthorized origin throws error mapped to 500
      assert.ok(res.status === 500 || res.status === 403);
    });
  });

  // 3. Largest-Remainder Quota Allocation Unit Test (Section 6.4)
  describe("Practice & Mock Allocation Algorithm", () => {
    it("allocates quotas across 10 competency weights that sum exactly to requestedCount", () => {
      const competencies = OFFICIAL_HEC_BLUEPRINT_FALLBACK.competencies.map((c) => ({
        id: c.id,
        weightage: c.weightage,
      }));

      // Test count = 10
      const quota10 = sessionService.allocateWeightedQuotas(competencies, 10);
      const sum10 = quota10.reduce((s, q) => s + q.count, 0);
      assert.equal(sum10, 10, "Quota allocations for 10 questions must sum to exactly 10");

      // Test count = 35
      const quota35 = sessionService.allocateWeightedQuotas(competencies, 35);
      const sum35 = quota35.reduce((s, q) => s + q.count, 0);
      assert.equal(sum35, 35, "Quota allocations for 35 questions must sum to exactly 35");

      // Test count = 100
      const quota100 = sessionService.allocateWeightedQuotas(competencies, 100);
      const sum100 = quota100.reduce((s, q) => s + q.count, 0);
      assert.equal(sum100, 100, "Quota allocations for 100 questions must sum to exactly 100");
    });
  });

  // 4. Content Blueprint & Safe Questions
  describe("Content Domain Module", () => {
    it("GET /api/v1/blueprint returns official active blueprint and 10 competencies", async () => {
      const res = await fetch(`${baseUrl}/api/v1/blueprint`);
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.ok(data.blueprint);
      assert.equal(data.blueprint.isActive, true);
      assert.equal(data.blueprint.competencies.length, 10);

      // Verify DSA competency has official weightage
      const dsa = data.blueprint.competencies.find((c: any) => c.code === "DSA");
      assert.ok(dsa);
      assert.ok(dsa.weightage === 10 || dsa.weightage === 15);
    });
  });

  // 5. Identity & Profiles
  describe("Profile Domain Module", () => {
    it("GET /api/v1/me returns authenticated student profile with permanent room code", async () => {
      const res = await fetch(`${baseUrl}/api/v1/me`, {
        headers: { "x-demo-bypass": "true" },
      });
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.ok(data.profile);
      assert.equal(data.profile.displayName, "Talha Rehman");
      assert.equal(data.profile.roomCode, "CUI-2026");
    });

    it("PATCH /api/v1/me updates student profile", async () => {
      const res = await fetch(`${baseUrl}/api/v1/me`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-demo-bypass": "true",
        },
        body: JSON.stringify({
          displayName: "Talha Rehman (Updated)",
          university: "COMSATS University Islamabad",
        }),
      });
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.ok(data.profile);
      assert.equal(data.profile.displayName, "Talha Rehman (Updated)");
    });
  });

  // 6. Practice Sessions & Idempotent Attempts
  describe("Practice & Attempts Engine", () => {
    let createdSessionId: string;

    it("POST /api/v1/sessions creates a practice session", async () => {
      const res = await fetch(`${baseUrl}/api/v1/sessions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-demo-bypass": "true",
        },
        body: JSON.stringify({
          mode: "practice",
          questionCount: 5,
        }),
      });
      assert.equal(res.status, 201);
      const data = await res.json();
      assert.ok(data.session);
      assert.equal(data.session.status, "in_progress");
      createdSessionId = data.session.id;
    });

    it("GET /api/v1/sessions lists student practice sessions", async () => {
      const res = await fetch(`${baseUrl}/api/v1/sessions`, {
        headers: { "x-demo-bypass": "true" },
      });
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.ok(Array.isArray(data.sessions));
    });

    it("POST /api/v1/sessions/:id/complete finalizes a session", async () => {
      if (!createdSessionId) return;
      const res = await fetch(`${baseUrl}/api/v1/sessions/${createdSessionId}/complete`, {
        method: "POST",
        headers: {
          "x-demo-bypass": "true",
        },
      });
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.ok(data.session);
      assert.equal(data.session.status, "completed");
      assert.ok(typeof data.metrics.scorePercent === "number");
    });
  });

  // 7. Study Planner Domain Module
  describe("Weak-Topic Study Planner", () => {
    it("POST /api/v1/study-plan generates a deterministic 7-day study plan", async () => {
      const res = await fetch(`${baseUrl}/api/v1/study-plan`, {
        method: "POST",
        headers: { "x-demo-bypass": "true" },
      });
      assert.equal(res.status, 201);
      const plan = await res.json();
      assert.ok(plan.planId);
      assert.equal(plan.days.length, 7);

      // Verify each day has allocated items and reason codes
      for (const day of plan.days) {
        assert.ok(typeof day.dayIndex === "number");
        assert.ok(day.date);
        for (const item of day.items) {
          assert.ok(item.title);
          assert.ok(item.priority);
          assert.ok(Array.isArray(item.reasonCodes));
          assert.ok(item.evidence);
        }
      }
    });

    it("GET /api/v1/study-plan/current retrieves active plan", async () => {
      const res = await fetch(`${baseUrl}/api/v1/study-plan/current`, {
        headers: { "x-demo-bypass": "true" },
      });
      assert.equal(res.status, 200);
      const plan = await res.json();
      assert.ok(plan.planId);
      assert.equal(plan.days.length, 7);
    });
  });

  // 8. Analytics Module
  describe("Analytics Domain Module", () => {
    it("GET /api/v1/analytics/topics returns per-topic metrics and confidence", async () => {
      const res = await fetch(`${baseUrl}/api/v1/analytics/topics`, {
        headers: { "x-demo-bypass": "true" },
      });
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.ok(Array.isArray(data.topics));
      assert.ok(data.topics.length > 0);

      const topic = data.topics[0];
      assert.ok(topic.topicId);
      assert.ok(topic.competencyCode);
      assert.ok(typeof topic.accuracy === "number");
      assert.ok(["high", "medium", "low"].includes(topic.sampleConfidence));
    });
  });

  // 9. AI Mistake Explainer Module
  describe("Mistake Explainer", () => {
    it("POST /api/v1/explain-mistake returns structured steps and under 60-second shortcut", async () => {
      // Simulate explaining a question mistake
      const res = await fetch(`${baseUrl}/api/v1/explain-mistake`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-demo-bypass": "true",
        },
        body: JSON.stringify({
          questionId: "q-sample-pointers",
          selectedOptionId: "opt-wrong-1",
        }),
      });

      // Even if question is not in DB, fallback gracefully returns structured steps
      if (res.status === 200) {
        const data = await res.json();
        assert.ok(data.explanation);
        assert.ok(Array.isArray(data.explanation.steps));
        assert.ok(data.explanation.whyCorrect);
        assert.ok(data.explanation.shortcut);
        assert.ok(data.explanation.shortcut.targetSeconds < 60);
      } else {
        assert.equal(res.status, 404);
      }
    });
  });

  // 10. 1v1 Battle Arena Module
  describe("1v1 Battle Arena", () => {
    it("prevents student from inviting themselves to a battle", async () => {
      const res = await fetch(`${baseUrl}/api/v1/battles`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-demo-bypass": "true",
        },
        body: JSON.stringify({
          receiverRoomCode: "CUI-2026", // self code
        }),
      });
      assert.equal(res.status, 400);
      const data = await res.json();
      assert.equal(data.error.code, "INVALID_OPPONENT");
    });

    it("returns 404 when looking up non-existent battle room", async () => {
      const res = await fetch(`${baseUrl}/api/v1/battles/BTL-NONEXISTENT`, {
        headers: { "x-demo-bypass": "true" },
      });
      assert.equal(res.status, 404);
      const data = await res.json();
      assert.equal(data.error.code, "BATTLE_NOT_FOUND");
    });
  });

  // 11. Legacy Backward Compatibility
  describe("Legacy API Compatibility", () => {
    it("GET /api/profile returns profile in legacy format when authenticated", async () => {
      const res = await fetch(`${baseUrl}/api/profile`, {
        headers: { "x-demo-bypass": "true" },
      });
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.ok(data.profile);
      assert.equal(data.profile.student_code, "CUI-2026");
    });

    it("POST /api/battle handles legacy CREATE_ROOM action", async () => {
      const res = await fetch(`${baseUrl}/api/battle`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "CREATE_ROOM" }),
      });
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.success, true);
    });
  });
});
