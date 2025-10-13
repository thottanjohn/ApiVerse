import { Component, EventEmitter, Output, HostListener, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-context-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './context-menu.component.html',
  styleUrls: ['./context-menu.component.scss']
})
export class ContextMenuComponent {
  @Input() isVisible: boolean = false;
  @Input() position: { x: number; y: number } = { x: 0, y: 0 };
  @Input() nodeType: 'collection' | 'folder' | 'request' = 'collection';
  
  @Output() edit = new EventEmitter<void>();
  @Output() duplicate = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();
  @Output() addFolder = new EventEmitter<void>();
  @Output() addRequest = new EventEmitter<void>();

  @HostListener('document:click')
  onDocumentClick(): void {
    if (this.isVisible) {
      // The parent component will handle hiding the context menu
      // when clicking elsewhere due to the document click listener in TreeComponent
    }
  }

  onEdit(event: Event): void {
    event.stopPropagation();
    this.edit.emit();
  }

  onDuplicate(event: Event): void {
    event.stopPropagation();
    this.duplicate.emit();
  }

  onDelete(event: Event): void {
    event.stopPropagation();
    this.delete.emit();
  }

  onAddFolder(event: Event): void {
    event.stopPropagation();
    this.addFolder.emit();
  }

  onAddRequest(event: Event): void {
    event.stopPropagation();
    this.addRequest.emit();
  }

  get editText(): string {
    return `Edit ${this.nodeType.charAt(0).toUpperCase() + this.nodeType.slice(1)}`;
  }

  get duplicateText(): string {
    return `Duplicate ${this.nodeType.charAt(0).toUpperCase() + this.nodeType.slice(1)}`;
  }

  get deleteText(): string {
    return `Delete ${this.nodeType.charAt(0).toUpperCase() + this.nodeType.slice(1)}`;
  }

  get canAddFolder(): boolean {
    return this.nodeType === 'collection' || this.nodeType === 'folder';
  }

  get canAddRequest(): boolean {
    return this.nodeType === 'collection' || this.nodeType === 'folder';
  }
}