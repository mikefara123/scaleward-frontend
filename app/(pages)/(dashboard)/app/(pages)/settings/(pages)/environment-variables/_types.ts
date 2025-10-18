/**
 * Environment Variables Types
 */

export type EnvironmentVariable = {
  id: number;
  key: string;
  value: string;
  created_at: string;
  updated_at: string;
};

export type CreateEnvironmentVariableInput = {
  key: string;
  value: string;
};

export type UpdateEnvironmentVariableInput = {
  key: string;
  value: string;
};

export type EnvironmentVariablesResponse = {
  result: EnvironmentVariable[];
};

export type EnvironmentVariableResponse = {
  result: EnvironmentVariable;
};

