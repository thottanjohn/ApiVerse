import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogContent, MatDialogActions } from '@angular/material/dialog';
import { Folder, ModalData } from '../../../models';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-folder-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogActions, MatDialogContent, MatButtonModule],
  templateUrl: './folder-modal.component.html',
  styleUrls: ['./folder-modal.component.scss']
})
export class FolderModalComponent {
  folder: Partial<Folder> = {};

  constructor(
    public dialogRef: MatDialogRef<FolderModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ModalData
  ) {
    if (data.node) {
      this.folder = { ...data.node };
    } else {
      this.folder = {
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
    if (this.folder.name?.trim()) {
      this.dialogRef.close(this.folder);
    }
  }
}