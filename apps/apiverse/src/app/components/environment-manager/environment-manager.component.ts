// src/app/environment-manager/environment-manager.component.ts

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EnvironmentService } from '../../services';
import { Environment, EnvironmentVariable } from '../../models/';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-environment-manager',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './environment-manager.component.html',
  styleUrls: ['./environment-manager.component.css']
})
export class EnvironmentManagerComponent implements OnInit {
  environmentForm!: FormGroup;
  editingEnv: Environment | null = null; // Stores the environment being edited
  environments$: Observable<Environment[]>; // Observable for environments
  constructor(
    private fb: FormBuilder,
    private environmentService: EnvironmentService
  ) {
        this.environments$ = this.environmentService.environments$;
  }

  ngOnInit(): void {
    this.initForm();

  }

  private initForm(env?: Environment): void {
    this.editingEnv = env || null;
    const variables = env ? env.variables : [{ key: '', value: '', enabled: true }];

    this.environmentForm = this.fb.group({
      id: [env?.id || ''],
      name: [env?.name || '', Validators.required],
      variables: this.fb.array(variables.map(v => this.createVariableGroup(v)))
    });
  }

  get variableControls() {
    return (this.environmentForm.get('variables') as FormArray).controls;
  }

  createVariableGroup(variable: EnvironmentVariable): FormGroup {
    return this.fb.group({
      key: [variable.key, Validators.required],
      value: [variable.value, Validators.required],
      enabled: [variable.enabled]
    });
  }

  addVariable(): void {
    (this.environmentForm.get('variables') as FormArray).push(this.createVariableGroup({ key: '', value: '', enabled: true }));
  }

  removeVariable(index: number): void {
    (this.environmentForm.get('variables') as FormArray).removeAt(index);
  }

  onSubmit(): void {
    if (this.environmentForm.valid) {
      const formValue = this.environmentForm.value as Environment;
      
      // Filter out empty variables (optional)
      formValue.variables = formValue.variables.filter(v => v.key || v.value);

      if (this.editingEnv) {
        this.environmentService.updateEnvironment(formValue);
      } else {
        this.environmentService.addEnvironment(formValue);
      }
      this.initForm(); // Reset form
    }
  }

  editEnvironment(env: Environment): void {
    this.initForm(env);
  }

  deleteEnvironment(id: string): void {
    if (confirm('Are you sure you want to delete this environment?')) {
      this.environmentService.deleteEnvironment(id);
    }
  }

  cancelEdit(): void {
    this.initForm();
  }
}