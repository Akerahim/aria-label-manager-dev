const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const { createDatabase } = require("../src/db");
const { createApp } = require("../src/app");

function createTestConfig() {
  return {
    appMode: "demo",
    nodeEnv: "test",
    isProduction: false,
    port: 0,
    databaseUrl: "",
    sessionSecret: "test-secret",
    cookieSecure: false,
    projectRoot: process.cwd()
  };
}

async function createTestContext() {
  const config = createTestConfig();
  const db = await createDatabase(config);
  const app = createApp(db, config);
  const agent = request.agent(app);
  return { db, app, agent };
}

test("health endpoint is public", async () => {
  const { db, app } = await createTestContext();
  try {
    const response = await request(app).get("/api/health");

    assert.equal(response.status, 200);
    assert.equal(response.body.ok, true);
    assert.equal(response.body.mode, "demo");
  } finally {
    await db.close();
  }
});

test("login exposes session and csrf token", async () => {
  const { db, agent } = await createTestContext();
  try {
    const meResponse = await agent.get("/api/auth/me");
    assert.equal(meResponse.status, 200);
    assert.equal(meResponse.body.authenticated, false);

    const loginResponse = await agent.post("/api/auth/login").send({
      email: "manager@aria.local",
      password: "demo-manager"
    });

    assert.equal(loginResponse.status, 200);
    assert.equal(loginResponse.body.user.role, "manager");
    assert.ok(loginResponse.body.csrfToken);

    const dashboardResponse = await agent.get("/api/dashboard");
    assert.equal(dashboardResponse.status, 200);
    assert.ok(Array.isArray(dashboardResponse.body.tasks));
  } finally {
    await db.close();
  }
});

test("bootstrap accepts an 8 character password and creates the first admin", async () => {
  const { db, agent } = await createTestContext();
  try {
    await db.query("DELETE FROM users");

    const statusBefore = await agent.get("/api/auth/bootstrap-status");
    assert.equal(statusBefore.status, 200);
    assert.equal(statusBefore.body.requiresBootstrap, true);

    const bootstrapResponse = await agent.post("/api/auth/bootstrap").send({
      fullName: "Serge Loba",
      email: "newtimecommunication@gmail.com",
      password: "lobaria1"
    });

    assert.equal(bootstrapResponse.status, 201);
    assert.equal(bootstrapResponse.body.user.role, "admin");
    assert.equal(bootstrapResponse.body.user.email, "newtimecommunication@gmail.com");

    const statusAfter = await agent.get("/api/auth/bootstrap-status");
    assert.equal(statusAfter.status, 200);
    assert.equal(statusAfter.body.requiresBootstrap, false);
  } finally {
    await db.close();
  }
});

test("mutating routes require csrf and accept protected writes with valid token", async () => {
  const { db, agent } = await createTestContext();
  try {
    const loginResponse = await agent.post("/api/auth/login").send({
      email: "manager@aria.local",
      password: "demo-manager"
    });

    const csrfToken = loginResponse.body.csrfToken;

    const deniedResponse = await agent.post("/api/tasks").send({
      title: "Should fail",
      category: "ops",
      priority: "low",
      status: "open",
      dueDate: "2026-03-24",
      relatedType: "",
      relatedId: "",
      recommendation: "missing csrf",
      source: "manual"
    });

    assert.equal(deniedResponse.status, 403);

    const okResponse = await agent
      .post("/api/tasks")
      .set("x-csrf-token", csrfToken)
      .send({
        title: "Protected task",
        category: "ops",
        priority: "medium",
        status: "open",
        dueDate: "2026-03-24",
        relatedType: "",
        relatedId: "",
        recommendation: "csrf ok",
        source: "manual"
      });

    assert.equal(okResponse.status, 201);
    assert.equal(okResponse.body.ok, true);

    const dashboardResponse = await agent.get("/api/dashboard");
    assert.equal(
      dashboardResponse.body.tasks.some((item) => item.title === "Protected task"),
      true
    );
  } finally {
    await db.close();
  }
});

test("preferences persist locale and theme and are exposed by auth/me", async () => {
  const { db, agent } = await createTestContext();
  try {
    const loginResponse = await agent.post("/api/auth/login").send({
      email: "manager@aria.local",
      password: "demo-manager"
    });

    const csrfToken = loginResponse.body.csrfToken;
    const preferencesResponse = await agent
      .post("/api/preferences")
      .set("x-csrf-token", csrfToken)
      .send({
        locale: "en",
        theme: "light",
        claudeChromeAcknowledged: true,
        claudeChromeSiteApproved: true,
        claudeChromeEnabled: true,
        claudeChromeModel: "opus-4.6",
        claudeChromePermissionMode: "manual_only"
      });

    assert.equal(preferencesResponse.status, 200);
    assert.equal(preferencesResponse.body.user.preferred_locale, "en");
    assert.equal(preferencesResponse.body.user.preferred_theme, "light");
    assert.equal(preferencesResponse.body.user.claude_chrome_acknowledged, true);
    assert.equal(preferencesResponse.body.user.claude_chrome_site_approved, true);
    assert.equal(preferencesResponse.body.user.claude_chrome_enabled, true);
    assert.equal(preferencesResponse.body.user.claude_chrome_model, "opus-4.6");
    assert.equal(preferencesResponse.body.user.claude_chrome_permission_mode, "manual_only");

    const meResponse = await agent.get("/api/auth/me");
    assert.equal(meResponse.status, 200);
    assert.equal(meResponse.body.user.preferred_locale, "en");
    assert.equal(meResponse.body.user.preferred_theme, "light");
    assert.equal(meResponse.body.user.claude_chrome_enabled, true);
    assert.deepEqual(meResponse.body.supportedLocales, ["fr", "en"]);
    assert.deepEqual(meResponse.body.supportedThemes, ["light", "dark"]);
    assert.deepEqual(meResponse.body.supportedClaudeChromeModels, ["sonnet-4.6", "opus-4.6", "haiku-4.5"]);
    assert.deepEqual(meResponse.body.supportedClaudeChromePermissionModes, ["ask_before_acting", "manual_only"]);
  } finally {
    await db.close();
  }
});

test("claude in chrome cannot be enabled without acknowledgement and approved site", async () => {
  const { db, agent } = await createTestContext();
  try {
    const loginResponse = await agent.post("/api/auth/login").send({
      email: "manager@aria.local",
      password: "demo-manager"
    });

    const csrfToken = loginResponse.body.csrfToken;

    const missingAck = await agent
      .post("/api/preferences")
      .set("x-csrf-token", csrfToken)
      .send({
        claudeChromeEnabled: true
      });

    assert.equal(missingAck.status, 400);
    assert.match(missingAck.body.error, /acknowledgement/i);

    const missingApprovedSite = await agent
      .post("/api/preferences")
      .set("x-csrf-token", csrfToken)
      .send({
        claudeChromeAcknowledged: true,
        claudeChromeEnabled: true
      });

    assert.equal(missingApprovedSite.status, 400);
    assert.match(missingApprovedSite.body.error, /approved/i);
  } finally {
    await db.close();
  }
});

test("copilot falls back to the persisted user locale and can create a follow-up task", async () => {
  const { db, agent } = await createTestContext();
  try {
    const loginResponse = await agent.post("/api/auth/login").send({
      email: "manager@aria.local",
      password: "demo-manager"
    });

    const csrfToken = loginResponse.body.csrfToken;

    await agent
      .post("/api/preferences")
      .set("x-csrf-token", csrfToken)
      .send({
        locale: "en",
        theme: "dark"
      });

    const beforeDashboard = await agent.get("/api/dashboard");
    const beforeTaskCount = beforeDashboard.body.tasks.length;

    const copilotResponse = await agent
      .post("/api/copilot/messages")
      .set("x-csrf-token", csrfToken)
      .send({
        section: "contracts",
        history: [{ role: "user", content: "Show me the contract risks." }],
        message: "Please create task and follow up on pending signatures."
      });

    assert.equal(copilotResponse.status, 200);
    assert.equal(copilotResponse.body.ok, true);
    assert.equal(copilotResponse.body.locale, "en");
    assert.ok(copilotResponse.body.taskCreatedId);
    assert.match(copilotResponse.body.reply, /Current state/);
    assert.match(copilotResponse.body.reply, /I created a follow-up task linked to your request\./);

    const afterDashboard = await agent.get("/api/dashboard");
    assert.equal(afterDashboard.body.tasks.length, beforeTaskCount + 1);
    assert.equal(
      afterDashboard.body.tasks.some((item) => item.id === copilotResponse.body.taskCreatedId),
      true
    );
  } finally {
    await db.close();
  }
});
