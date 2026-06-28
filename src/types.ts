export type EnvType = 'string' | 'number' | 'boolean';

export interface EnvFieldConfig {
  type: EnvType;
  required?: boolean;
  default?: string | number | boolean;
}

export type EnvSchema = Record<string, EnvFieldConfig>;

export type InferEnv<T extends EnvSchema> = {
  [K in keyof T]: T[K]['type'] extends 'number'
    ? number
    : T[K]['type'] extends 'boolean'
    ? boolean
    : string;
};
