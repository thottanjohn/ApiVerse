import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA,MatDialogActions, MatDialogContent } from '@angular/material/dialog';
import { ICollectionRequest, ModalData } from '../../../models';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-request-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogActions, MatDialogContent, MatButtonModule],
  templateUrl: './request-modal.component.html',
  styleUrls: ['./request-modal.component.scss']
})
export class RequestModalComponent {
  request: Partial<ICollectionRequest> = {};
  methods: string[] = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

  constructor(
    public dialogRef: MatDialogRef<RequestModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ModalData
  ) {
    if (data.node) {
      this.request = { ...data.node };
      // Convert headers object to string for editing
      if (this.request.headers && typeof this.request.headers === 'object') {
        this.request.headers = JSON.stringify(this.request.headers, null, 2);
      }
    } else {
      this.request = {
        name: '',
        method: 'GET',
        url: '',
        headers: '{}',
        body: ''
      };
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (!this.request.name?.trim()) {
      alert('Please enter a request name');
      return;
    }

    if (!this.request.url?.trim()) {
      alert('Please enter a URL');
      return;
    }

    // Parse headers
    let headers = {};
    if (this.request.headers) {
      try {
        headers = JSON.parse(this.request.headers as string);
      } catch (e) {
        alert('Invalid JSON in headers field');
        return;
      }
    }

    // Validate body JSON if provided
    if (this.request.body) {
      try {
        JSON.parse(this.request.body);
      } catch (e) {
        alert('Invalid JSON in body field');
        return;
      }
    }

    this.dialogRef.close({
      ...this.request,
      headers
    });
  }
}