import { describe, it, expect } from 'vitest';
import { createEnv } from '../src/index';

describe('createEnv', () => {
  it('parses string values', () => {
    const env = createEnv({ DB_URL: { type: 'string' } }, { DB_URL: 'postgres://localhost/db' });
    expect(env.DB_URL).toBe('postgres://localhost/db');
  });

  it('parses number values', () => {
    const env = createEnv({ PORT: { type: 'number' } }, { PORT: '3000' });
    expect(env.PORT).toBe(3000);
  });

  it('parses boolean true', () => {
    const env = createEnv({ DEBUG: { type: 'boolean' } }, { DEBUG: 'true' });
    expect(env.DEBUG).toBe(true);
  });

  it('parses boolean false', () => {
    const env = createEnv({ DEBUG: { type: 'boolean' } }, { DEBUG: 'false' });
    expect(env.DEBUG).toBe(false);
  });

  it('parses boolean from 1/0', () => {
    const env = createEnv({ FLAG: { type: 'boolean' } }, { FLAG: '1' });
    expect(env.FLAG).toBe(true);
  });

  it('uses default for missing string', () => {
    const env = createEnv({ HOST: { type: 'string', default: 'localhost' } }, {});
    expect(env.HOST).toBe('localhost');
  });

  it('uses default for missing number', () => {
    const env = createEnv({ PORT: { type: 'number', default: 8080 } }, {});
    expect(env.PORT).toBe(8080);
  });

  it('uses default for missing boolean', () => {
    const env = createEnv({ DEBUG: { type: 'boolean', default: false } }, {});
    expect(env.DEBUG).toBe(false);
  });

  it('throws on missing required var', () => {
    expect(() =>
      createEnv({ SECRET: { type: 'string', required: true } }, {})
    ).toThrow('Missing required env var: SECRET');
  });

  it('throws on invalid number', () => {
    expect(() =>
      createEnv({ PORT: { type: 'number' } }, { PORT: 'abc' })
    ).toThrow('PORT must be a number');
  });

  it('throws on invalid boolean', () => {
    expect(() =>
      createEnv({ DEBUG: { type: 'boolean' } }, { DEBUG: 'yes' })
    ).toThrow('DEBUG must be a boolean');
  });

  it('collects multiple errors at once', () => {
    expect(() =>
      createEnv(
        {
          A: { type: 'string', required: true },
          B: { type: 'number' },
        },
        { B: 'not-a-number' }
      )
    ).toThrow('typesafe-env validation failed');
  });
});
