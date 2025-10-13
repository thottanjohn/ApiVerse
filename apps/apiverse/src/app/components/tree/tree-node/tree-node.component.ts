import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TreeNode, isCollectionRequest, Collection, Folder, ICollectionRequest } from '../../../models';

@Component({
  selector: 'app-tree-node',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tree-node.component.html',
  styleUrls: ['./tree-node.component.scss']
})
export class TreeNodeComponent {
  @Input() node!: TreeNode;
  @Input() level: number = 0;
  @Input() isExpanded: boolean = false;
  
  @Output() toggle = new EventEmitter<void>();
  @Output() favorite = new EventEmitter<void>();
  @Output() contextMenu = new EventEmitter<{ x: number; y: number }>();
  @Output() select = new EventEmitter<void>();

  onToggle(event: Event): void {
    event.stopPropagation();
    this.toggle.emit();
  }

  onFavorite(event: Event): void {
    event.stopPropagation();
    this.favorite.emit();
  }

  onContextMenu(event: MouseEvent): void {
    event.preventDefault(); // Prevent default browser context menu
    event.stopPropagation();
    // Emit position object instead of the MouseEvent
    this.contextMenu.emit({ x: event.clientX, y: event.clientY });
  }

  onSelect(): void {
    this.select.emit();
  }

  get paddingLeft(): string {
    return `${this.level * 16}px`;
  }

  get isCollection(): boolean {
    return !this.isRequest && 'folders' in this.node && 'requests' in this.node;
  }

  get isFolder(): boolean {
    return this.isCollection && 'folders' in this.node;
  }

  get isRequest(): boolean {
    return isCollectionRequest(this.node);
  }

  get hasChildren(): boolean {
    if (this.isRequest) return false;
    const node = this.node as Collection | Folder;
    return (node.folders && node.folders.length > 0) || (node.requests && node.requests.length > 0);
  }

  get methodClass(): string {
    if (!this.isRequest) return '';
    const request = this.node as ICollectionRequest;
    return `method-${request.method.toLowerCase()}`;
  }

  get isFavourite(): boolean {
    if (this.isRequest) return false;
    const collectionOrFolder = this.node as Collection | Folder;
    return collectionOrFolder.isFavourite || false;
  }

  get folderIcon(): string {
    if (this.isRequest) return 'description';
    return this.isFavourite ? 'folder_special' : 'folder';
  }

  get nodeName(): string {
    return this.node.name;
  }

  get requestMethod(): string {
    if (!this.isRequest) return '';
    const request = this.node as ICollectionRequest;
    return request.method;
  }
}