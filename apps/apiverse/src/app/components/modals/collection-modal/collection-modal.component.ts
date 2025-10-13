import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogContent, MatDialogActions } from '@angular/material/dialog';
import { Collection, ModalData } from '../../../models';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-collection-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogActions, MatDialogContent, MatButton],
  templateUrl: './collection-modal.component.html',
  styleUrls: ['./collection-modal.component.scss']
})
export class CollectionModalComponent {
  collection: Partial<Collection> = {};

  constructor(
    public dialogRef: MatDialogRef<CollectionModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ModalData
  ) {
    if (data.node) {
      this.collection = { ...data.node };
    } else {
      this.collection = {
        name: '',
        isFavourite: false,
        folders: [],
        requests: []
      };
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.collection.name?.trim()) {
      this.dialogRef.close(this.collection);
    }
  }
}