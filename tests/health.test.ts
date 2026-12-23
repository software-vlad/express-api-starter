import request from 'supertest';
import { beforeAll, afterAll, describe, expect, it } from 'vitest';
import app from '../src/index';

describe('Health route', () => {
  let server: any;

  beforeAll(async () => {
    server = app.listen(0);
  });

  afterAll(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  it('GET /health returns 200 with ok status', async () => {
    const res = await request(server).get('/health').expect(200);
    expect(res.body).toHaveProperty('status', 'ok');
    expect(res.body).toHaveProperty('uptime');
    expect(res.body).toHaveProperty('timestamp');
    expect(typeof res.body.uptime).toBe('number');
    expect(new Date(res.body.timestamp).toString()).not.toBe('Invalid Date');
  });

  it('GET /health does not require authentication', async () => {
    await request(server).get('/health').expect(200);
  });

  it('unknown routes return 404 JSON', async () => {
    const res = await request(server).get('/does-not-exist').expect(404);
    expect(res.body.error).toBe('Not found');
  });
});