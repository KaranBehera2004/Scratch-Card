import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

test("super administrators switch each business's features and the server enforces them", async t => {
  const temporary = await fs.mkdtemp(path.join(os.tmpdir(), "scratch-feature-test-"));
  Object.assign(process.env, {
    DOTENV_CONFIG_PATH: path.join(temporary, "no-env"), SCRATCH_DATA_ROOT: temporary, MONGODB_URI: "",
    AUTH_SECRET: "feature-fixture-isolated-private-secret",
    SUPER_ADMIN_EMAIL: "platform@example.test", SUPER_ADMIN_PASSWORD: "Platform-Test-Password",
    IMPACT_VIBES_EMAIL: "owner@example.test", IMPACT_VIBES_PASSWORD: "Owner-Test-Password",
  });
  for (const key of ["NETLIFY", "VERCEL", "AWS_LAMBDA_FUNCTION_NAME"]) delete process.env[key];
  const { app, connectDatabase } = await import("../src/app/index.js");
  await connectDatabase();
  const server = app.listen(0, "127.0.0.1");
  await new Promise(resolve => server.once("listening", resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  t.after(async () => {
    await new Promise(resolve => server.close(resolve));
    const resolved = await fs.realpath(temporary);
    assert.equal(resolved.toLowerCase(), path.join(await fs.realpath(os.tmpdir()), path.basename(temporary)).toLowerCase());
    assert.ok(path.basename(resolved).startsWith("scratch-feature-test-"));
    await fs.rm(resolved, { recursive: true, force: true });
  });
  const request = async (url, token, method = "GET", data) => {
    const response = await fetch(`${base}${url}`, { method,
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      ...(data === undefined ? {} : { body: JSON.stringify(data) }) });
    return { ...await response.json(), status: response.status };
  };
  const login = async (loginId, password) => (await request("/api/auth/login", "", "POST", { loginId, password })).token;
  const root = await login("platform@example.test", "Platform-Test-Password");
  const owner = await login("owner@example.test", "Owner-Test-Password");
  const id = "impact-vibes", prefix = `/api/portal/businesses/${id}`;
  await request(prefix, root, "PATCH", { limits: { card: 100, branch: 10, department: 10, account: 10 } });
  const hierarchy = await request(`${prefix}/departments/branches`, owner, "POST", {
    departments: [{ name: "North", branches: [{ name: "Sales" }] }],
  });
  assert.equal(hierarchy.status, 201, hierarchy.message);
  const [north] = hierarchy.departments, [sales] = hierarchy.branches;
  const draft = { businessId: id, branchId: sales.branchId, headline: "Surprise", offerTitle: "25% OFF",
    description: "Next visit", customerPhone: "9876543210" };
  const image = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";

  const features = (await request("/api/portal/businesses", owner)).businesses[0].features;
  assert.ok(Object.values(features).every(Boolean), "existing businesses keep every feature switched on");
  assert.equal((await request(prefix, owner, "PATCH", { features: { singleCards: true } })).status, 403,
    "a business cannot change its own switches");
  const off = await request(prefix, root, "PATCH", {
    features: Object.fromEntries(Object.keys(features).map(key => [key, false])),
  });
  assert.equal(off.status, 200, off.message);
  assert.ok(Object.values(off.business.features).every(value => value === false));

  // Creation switches apply to everyone.
  assert.equal((await request("/api/cards", owner, "POST", draft)).status, 403);
  assert.equal((await request("/api/cards", root, "POST", draft)).status, 403);
  assert.equal((await request("/api/cards/bulk", owner, "POST", { ...draft, idempotencyKey: "feature-switch-batch-01",
    branches: [{ branchId: sales.branchId, quantity: 1 }] })).status, 403);

  // Workspace permissions bind the business's accounts, never the super administrator.
  assert.equal((await request(`${prefix}/branches`, owner, "POST", { name: "Service", departmentId: north.departmentId })).status, 403);
  const service = await request(`${prefix}/branches`, root, "POST", { name: "Service", departmentId: north.departmentId });
  assert.equal(service.status, 201, service.message);
  assert.equal((await request(`${prefix}/branches/${service.branch.branchId}`, owner, "PATCH", { status: "paused" })).status, 403);
  assert.equal((await request(`${prefix}/departments/${north.departmentId}`, owner, "DELETE")).status, 403);
  assert.equal((await request(`${prefix}/brand-settings/${north.departmentId}`, owner, "PATCH", { name: "Renamed North" })).status, 403);
  assert.equal((await request(`${prefix}/brand-settings`, owner, "PATCH", { fixed: { name: "Partner", image } })).status, 403);
  assert.equal((await request(`${prefix}/brand-settings`, root, "PATCH", { fixed: { name: "Partner", image } })).status, 200);
  assert.equal((await request(prefix, owner, "PATCH", { name: "Renamed business" })).status, 403);
  assert.equal((await request(prefix, owner, "PATCH", { brand: { pageColor: "#123456" } })).status, 403);
  const staffDetails = { businessId: id, role: "branch-staff", name: "Counter", loginId: "COUNTER88",
    password: "Counter-Staff-Password", branchId: sales.branchId };
  assert.equal((await request("/api/portal/users", owner, "POST", staffDetails)).status, 403);
  const staff = await request("/api/portal/users", root, "POST", staffDetails);
  assert.equal(staff.status, 201, staff.message);
  assert.equal((await request(`/api/portal/users/${staff.user.id}`, owner, "PATCH", { status: "paused" })).status, 403);

  // Turned-off creation options are ignored rather than saved.
  assert.equal((await request(prefix, root, "PATCH", { features: { singleCards: true } })).status, 200);
  assert.equal((await request("/api/cards", owner, "POST", { ...draft, shareImage: image })).status, 403);
  assert.equal((await request("/api/scratch-images", owner, "POST", { businessId: id, image })).status, 403);
  const created = await request("/api/cards", owner, "POST", { ...draft, couponCode: "MYCODE-1",
    claimUrl: "https://example.test/claim", expiresAt: new Date(Date.now() + 864e5).toISOString(),
    campaignName: "Diwali", language: "hi", pageColor: "#123456", ticketColor: "#654321",
    scratchTitle: "Rub me", scratchColor: "#ff0000", scratchPattern: false, normalLogoScale: 140, normalLogoX: 40 });
  assert.equal(created.status, 201, created.message);
  assert.notEqual(created.couponCode, "MYCODE-1", "custom coupon codes are replaced by generated ones");
  const stored = (await request(`/api/portal/cards?business=${id}`, root)).cards.find(card => card.slug === created.slug);
  assert.equal(stored.claimUrl, "");
  assert.equal(stored.expiresAt, null);
  assert.equal(stored.campaignName, "");
  assert.equal(stored.language, "en");
  assert.equal(stored.pageColor, "#4b0024");
  assert.equal(stored.ticketColor, "#ffd5bd");
  assert.equal(stored.scratchTitle, "");
  assert.equal(stored.scratchColor, "#b8c0ce");
  assert.equal(stored.scratchPattern, true);
  assert.equal(stored.normalBrand.logoScale, undefined);
  assert.equal(stored.normalBrand.offsetX, undefined);
  assert.equal(stored.fixedBrand.image, "", "logos stay off the card while card images are switched off");

  // The customer page follows the business's current switches.
  const quiet = await request(`/api/cards/${created.slug}`);
  assert.ok(Object.values(quiet.experience).every(value => value === false));
  assert.equal((await request(prefix, root, "PATCH", { features: { giftIntro: true, couponQr: true } })).status, 200);
  const lively = await request(`/api/cards/${created.slug}`);
  assert.equal(lively.experience.giftIntro, true);
  assert.equal(lively.experience.couponQr, true);
  assert.equal(lively.experience.customerSharing, false);

  // Coupon permissions and redemption.
  const cardUrl = `/api/portal/cards/${created.slug}?business=${id}`;
  assert.equal((await request(cardUrl, owner, "PATCH", { disabled: true })).status, 403);
  assert.equal((await request(cardUrl, root, "PATCH", { disabled: true })).status, 200);
  assert.equal((await request(cardUrl, root, "PATCH", { disabled: false })).status, 200);
  assert.equal((await request(`/api/cards/${created.slug}/claim`, "", "POST")).status, 200);
  const staffToken = await login("COUNTER88", "Counter-Staff-Password");
  const scanned = await request("/api/portal/redeem", staffToken, "POST", { couponCode: created.couponCode, redemptionMethod: "qr" });
  assert.equal(scanned.status, 403);
  assert.match(scanned.message, /QR redemption is turned off/);
  assert.equal((await request("/api/portal/redeem", staffToken, "POST", {
    couponCode: created.couponCode, redemptionMethod: "manual" })).status, 200, "typing the code always works");
  assert.equal((await request(`${prefix}/cards/${created.slug}`, owner, "DELETE", { confirmCode: created.couponCode })).status, 403);

  // Switching everything back on restores the full workspace.
  const allOn = await request(prefix, root, "PATCH", {
    features: Object.fromEntries(Object.keys(features).map(key => [key, true])),
  });
  assert.equal(allOn.status, 200);
  assert.equal((await request(`${prefix}/branches/${service.branch.branchId}`, owner, "PATCH", { status: "paused" })).status, 200);
  const themed = await request("/api/cards", owner, "POST", { ...draft, campaignName: "Diwali", pageColor: "#123456" });
  assert.equal(themed.status, 201, themed.message);
  const themedCard = (await request(`/api/portal/cards?business=${id}`, root)).cards.find(card => card.slug === themed.slug);
  assert.equal(themedCard.campaignName, "Diwali");
  assert.equal(themedCard.pageColor, "#123456");
});
