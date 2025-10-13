// src/app/models/environment.model.ts

export interface EnvironmentVariable {
  key: string;
  value: string;
  enabled: boolean;
}

export interface Environment {
  id: string; // Unique identifier
  name: string;
  variables: EnvironmentVariable[];
}