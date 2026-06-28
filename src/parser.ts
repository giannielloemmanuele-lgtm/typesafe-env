import { EnvSchema, InferEnv } from './types';

export function parseEnv<T extends EnvSchema>(
  schema: T,
  source: NodeJS.ProcessEnv = process.env
): InferEnv<T> {
  const result: Record<string, unknown> = {};
  const errors: string[] = [];

  for (const [key, config] of Object.entries(schema)) {
    const raw = source[key];

    if (raw === undefined || raw === '') {
      if (config.default !== undefined) {
        result[key] = config.default;
        continue;
      }
      if (config.required !== false) {
        errors.push(`Missing required env var: ${key}`);
        continue;
      }
    }

    if (raw !== undefined && raw !== '') {
      if (config.type === 'number') {
        const num = Number(raw);
        if (isNaN(num)) errors.push(`${key} must be a number, got "${raw}"`);
        else result[key] = num;
      } else if (config.type === 'boolean') {
        if (!['true', 'false', '1', '0'].includes(raw.toLowerCase())) {
          errors.push(`${key} must be a boolean, got "${raw}"`);
        } else {
          result[key] = raw.toLowerCase() === 'true' || raw === '1';
        }
      } else {
        result[key] = raw;
      }
    }
  }

  if (errors.length > 0) {
    throw new Error(
      `\n❌ typesafe-env validation failed:\n${errors.map(e => `  • ${e}`).join('\n')}\n`
    );
  }

  return result as InferEnv<T>;
}
