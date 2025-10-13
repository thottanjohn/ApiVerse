import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { CollectionModalComponent } from '../components/modals/collection-modal/collection-modal.component';
import { FolderModalComponent } from '../components/modals/folder-modal/folder-modal.component';
import { RequestModalComponent } from '../components/modals/request-modal/request-modal.component';
import { TreeNode, ModalData } from '../models/';
import { EnvironmentManagerComponent } from '../components/environment-manager/environment-manager.component';

@Injectable({
  providedIn: 'root'
})
export class ModalService {
  constructor(private dialog: MatDialog) {}

  openCollectionModal(data?: ModalData): Observable<any> {
    return this.dialog.open(CollectionModalComponent, {
      width: '500px',
      data: data || {}
    }).afterClosed();
  }

  openFolderModal(data?: ModalData): Observable<any> {
    return this.dialog.open(FolderModalComponent, {
      width: '500px',
      data: data || {}
    }).afterClosed();
  }

  openRequestModal(data?: ModalData): Observable<any> {
    return this.dialog.open(RequestModalComponent, {
      width: '600px',
      data: data || {}
    }).afterClosed();
  }

  openEnvironmentalModal(data?: ModalData): Observable<any> {
    return this.dialog.open(EnvironmentManagerComponent, {
      width: '600px',
      data: data || {}
    }).afterClosed();
  }
}