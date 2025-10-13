// src/app/services/environment.service.ts

import { Injectable } from '@angular/core';
import { Environment } from '../models/environment.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EnvironmentService {
  private storageKey = 'api-client-environments';
  private environmentsSubject = new BehaviorSubject<Environment[]>(this.loadEnvironments());
  public environments$: Observable<Environment[]> = this.environmentsSubject.asObservable();

  constructor() { }

  private loadEnvironments(): Environment[] {
    const json = localStorage.getItem(this.storageKey);
    return json ? JSON.parse(json) : [];
  }

  private saveEnvironments(environments: Environment[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(environments));
    this.environmentsSubject.next(environments);
  }

  public addEnvironment(environment: Omit<Environment, 'id'>): void {
    const current = this.environmentsSubject.value;
    const newEnv: Environment = {
      ...environment,
      id: Date.now().toString(), // Simple unique ID
    };
    this.saveEnvironments([...current, newEnv]);
  }

  public updateEnvironment(updatedEnv: Environment): void {
    const current = this.environmentsSubject.value;
    const updatedList = current.map(env =>
      env.id === updatedEnv.id ? updatedEnv : env
    );
    this.saveEnvironments(updatedList);
  }

  public deleteEnvironment(id: string): void {
    const current = this.environmentsSubject.value;
    const updatedList = current.filter(env => env.id !== id);
    this.saveEnvironments(updatedList);
  }

  public getResolvedVariables(environmentId: string): Map<string, string> {
    const env = this.environmentsSubject.value.find(e => e.id === environmentId);
    const resolved = new Map<string, string>();
    if (env) {
      env.variables
        .filter(v => v.enabled && v.key.trim() !== '')
        .forEach(v => {
          resolved.set(v.key, v.value);
        });
    }
    return resolved;
  }
}