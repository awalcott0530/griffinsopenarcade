'use strict';

const assert = require('node:assert/strict');
const { mkdtempSync, rmSync } = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { after, before, test } = require('node:test');
const { createArcadeServer } = require('./server');

const directory = mkdtempSync(path.join(os.tmpdir(), 'griffins-arcade-'));
const databasePath = path.join(directory, 'test.sqlite');
const server = createArcadeServer({ databasePath });
let origin;
let host;
let auditDb;
let playerOneCookie;
let playerTwoCookie;

before(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  host = `127.0.0.1:${address.port}`;
  origin = `http://${host}`;
  auditDb = new DatabaseSync(databasePath);
});

after(async () => {
  auditDb.close();
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  rmSync(directory, { recursive: true, force: true });
});

async function request(pathname, { method = 'GET', body, cookie, requestOrigin = origin } = {}) {
  const headers = { host };
  if (requestOrigin) headers.origin = requestOrigin;
  if (body !== undefined) headers['content-type'] = 'application/json';
  if (cookie) headers.cookie = cookie;
  const response = await fetch(`${origin}${pathname}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const payload = await response.json();
  return { response, payload };
}

async function register(username) {
  const { response, payload } = await request('/api/register', {
    method: 'POST',
    body: { username, password: 'a-strong-test-password' },
  });
  assert.equal(response.status, 201);
  return { cookie: response.headers.get('set-cookie').split(';')[0], payload };
}

test('missions award levels, gems, and game slots; shop, trades, and privacy work', async () => {
  const first = await register('PilotOne');
  playerOneCookie = first.cookie;
  assert.equal(first.payload.user.level, 1);
  assert.equal(first.payload.user.gems, 50);
  assert.equal(first.payload.gameSlots, 0);

  const { response: lockedResponse } = await request('/api/games', {
    method: 'POST',
    cookie: playerOneCookie,
    body: { title: 'Locked Game', url: 'https://example.com/game' },
  });
  assert.equal(lockedResponse.status, 403);

  const { payload: run } = await request('/api/game-runs', { method: 'POST', cookie: playerOneCookie });
  auditDb.prepare('UPDATE game_runs SET started_at = ? WHERE id = ?').run(Date.now() - 31_000, run.runId);
  const { response: completionResponse, payload: completion } = await request(`/api/game-runs/${run.runId}/complete`, {
    method: 'POST',
    cookie: playerOneCookie,
    body: { survivedSeconds: 30 },
  });
  assert.equal(completionResponse.status, 200);
  assert.equal(completion.user.level, 2);
  assert.equal(completion.user.gems, 120);
  assert.equal(completion.gameSlots, 1);
  assert.equal(completion.unlockedGames.length, 2);
  assert.equal(completion.completedMissions.length, 3);

  const { payload: repeatedRun } = await request('/api/game-runs', { method: 'POST', cookie: playerOneCookie });
  const { payload: repeatedCompletion } = await request(`/api/game-runs/${repeatedRun.runId}/complete`, {
    method: 'POST',
    cookie: playerOneCookie,
    body: { survivedSeconds: 0 },
  });
  assert.equal(repeatedCompletion.xpGained, 0);
  assert.equal(repeatedCompletion.gemsGained, 0);

  const { response: gameResponse, payload: gameState } = await request('/api/games', {
    method: 'POST',
    cookie: playerOneCookie,
    body: { title: 'My Web Game', url: 'https://example.com/game' },
  });
  assert.equal(gameResponse.status, 201);
  assert.equal(gameState.games.length, 1);
  assert.equal(gameState.gamesUsed, 1);

  auditDb.prepare('UPDATE users SET xp_total = 200 WHERE username = ?').run('PilotOne');
  const { payload: levelThreeState } = await request('/api/me', { cookie: playerOneCookie });
  assert.equal(levelThreeState.user.level, 3);
  assert.equal(levelThreeState.user.xp, 0);
  assert.equal(levelThreeState.gameSlots, 2);
  assert.equal(levelThreeState.unlockedGames.length, 3);
  assert.equal(levelThreeState.nextGame.unlockLevel, 4);
  const { payload: secondGameState } = await request('/api/games', {
    method: 'POST',
    cookie: playerOneCookie,
    body: { title: 'Second Web Game', url: 'https://example.com/another-game' },
  });
  assert.equal(secondGameState.gamesUsed, 2);

  const { response: invalidUrlResponse } = await request('/api/games', {
    method: 'POST',
    cookie: playerOneCookie,
    body: { title: 'Unsafe', url: 'http://example.com/game' },
  });
  assert.equal(invalidUrlResponse.status, 400);

  const { response: purchaseResponse, payload: purchased } = await request('/api/shop/avatar-fox/purchase', {
    method: 'POST',
    cookie: playerOneCookie,
  });
  assert.equal(purchaseResponse.status, 201);
  const fox = purchased.inventory.find((item) => item.itemId === 'avatar-fox');
  assert.ok(fox?.tradable);

  const second = await register('PilotTwo');
  playerTwoCookie = second.cookie;
  auditDb.prepare('UPDATE users SET gems = 100 WHERE username = ?').run('PilotTwo');
  const { payload: secondPurchase } = await request('/api/shop/avatar-bunny/purchase', {
    method: 'POST',
    cookie: playerTwoCookie,
  });
  const bunny = secondPurchase.inventory.find((item) => item.itemId === 'avatar-bunny');
  assert.ok(bunny?.tradable);

  const { response: tradeResponse, payload: trade } = await request('/api/trades', {
    method: 'POST',
    cookie: playerOneCookie,
    body: { username: 'PilotTwo', offerInventoryId: fox.id, requestInventoryId: bunny.id },
  });
  assert.equal(tradeResponse.status, 201);
  const { response: acceptResponse } = await request(`/api/trades/${trade.id}/accept`, {
    method: 'POST',
    cookie: playerTwoCookie,
  });
  assert.equal(acceptResponse.status, 200);
  const { payload: firstAfterTrade } = await request('/api/me', { cookie: playerOneCookie });
  assert.ok(firstAfterTrade.inventory.some((item) => item.itemId === 'avatar-bunny'));

  await request('/api/profile/privacy', {
    method: 'PATCH',
    cookie: playerTwoCookie,
    body: { publicLevel: false },
  });
  const { payload: players } = await request('/api/players', { cookie: playerOneCookie });
  assert.equal(players.some((player) => player.username === 'PilotTwo'), false);
});

test('rejects cross-origin state changes and invalid credentials', async () => {
  const { response: originResponse } = await request('/api/register', {
    method: 'POST',
    requestOrigin: 'https://attacker.example',
    body: { username: 'PilotThree', password: 'a-strong-test-password' },
  });
  assert.equal(originResponse.status, 403);

  const { response: duplicateResponse } = await request('/api/register', {
    method: 'POST',
    body: { username: 'pilotone', password: 'a-strong-test-password' },
  });
  assert.equal(duplicateResponse.status, 409);

  const { response: loginResponse, payload: loginPayload } = await request('/api/login', {
    method: 'POST',
    body: { username: 'PilotOne', password: 'wrong-password-123' },
  });
  assert.equal(loginResponse.status, 401);
  assert.equal(loginPayload.error, 'Invalid username or password.');
});

test('serves the loading screen and its script', async () => {
  const page = await fetch(`${origin}/`);
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, /id="loading-screen"/);
  assert.match(html, /id="loading-music-toggle"/);

  const script = await fetch(`${origin}/app.js`);
  assert.equal(script.status, 200);
  assert.match(await script.text(), /function finishLoading\(\)/);
});
