import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TreeService } from '../../services/tree.service';
import { ModalService } from '../../services/modal.service';
import { TreeNodeComponent } from './tree-node/tree-node.component';
import { Collection, Folder, ICollectionRequest } from '../../models';
import { CollectionHeader } from '../collection-header/collection-header';
import { ContextMenuComponent } from '../context-menu/context-menu.component';

@Component({
  selector: 'app-tree',
  standalone: true,
  imports: [CommonModule, CollectionHeader, TreeNodeComponent, ContextMenuComponent],
  templateUrl: './tree.component.html',
  styleUrls: ['./tree.component.scss']
})
export class TreeComponent implements OnInit {
  collections: Collection[] = [];
  selectedNodeId: string | null = null;
  contextMenuTarget: string | null = null;
  contextMenuPosition = { x: 0, y: 0 };

  constructor(
    private treeService: TreeService,
    private modalService: ModalService
  ) { }

  ngOnInit(): void {
    this.treeService.collections$.subscribe(collections => {
      this.collections = collections;
    });
  }

  @HostListener('document:click')
  onDocumentClick(): void {
    this.contextMenuTarget = null;
  }

  onAddCollection(): void {
    this.modalService.openCollectionModal().subscribe(result => {
      if (result) {
        const collection: Collection = {
          id: this.treeService.generateId(),
          name: result.name,
          isFavourite: false,
          folders: [],
          requests: []
        };
        this.treeService.addCollection(collection);
      }
    });
  }

  onNodeToggle(nodeId: string): void {
    this.treeService.toggleNodeExpansion(nodeId);
  }

  onNodeFavorite(nodeId: string): void {
    this.treeService.toggleFavorite(nodeId);
  }

  onNodeContextMenu(nodeId: string, position: { x: number; y: number }): void {
    // Remove event.preventDefault() since we're receiving a position object, not a MouseEvent
    this.contextMenuTarget = nodeId;
    this.contextMenuPosition = position;
  }

  onNodeSelect(nodeId: string): void {
    this.selectedNodeId = nodeId;
    this.contextMenuTarget = null;
  }

  onContextMenuEdit(): void {
    if (!this.contextMenuTarget) return;

    const nodeId = this.contextMenuTarget;
    const node = this.treeService.findNode(nodeId);
    if (!node) return;

    if ('method' in node) {
      this.modalService.openRequestModal({ node }).subscribe(result => {
        if (result) {
          this.treeService.updateRequest(nodeId, result);
        }
        this.contextMenuTarget = null;
      });
    } else if ('folders' in node && 'requests' in node) {
      if (this.treeService.findParentNode(nodeId)) {
        // It's a folder
        this.modalService.openFolderModal({ node }).subscribe(result => {
          if (result) {
            this.treeService.updateFolder(nodeId, result);
          }
          this.contextMenuTarget = null;
        });
      } else {
        // It's a collection
        this.modalService.openCollectionModal({ node }).subscribe(result => {
          if (result) {
            this.treeService.updateCollection(nodeId, result);
          }
          this.contextMenuTarget = null;
        });
      }
    }
  }

  onContextMenuDuplicate(): void {
    if (!this.contextMenuTarget) return;

    const nodeId = this.contextMenuTarget;
    const node = this.treeService.findNode(nodeId);
    if (!node) return;

    const duplicatedNode = JSON.parse(JSON.stringify(node));
    duplicatedNode.id = this.treeService.generateId();
    duplicatedNode.name = `${node.name} (Copy)`;

    const parent = this.treeService.findParentNode(nodeId);

    if ('method' in node) {
      if (parent) {
        this.treeService.addRequest(parent.id, duplicatedNode);
      }
    } else if ('folders' in node && 'requests' in node) {
      if (parent) {
        this.treeService.addFolder(parent.id, duplicatedNode);
      } else {
        this.treeService.addCollection(duplicatedNode);
      }
    }

    this.contextMenuTarget = null;
  }

  onContextMenuDelete(): void {
    if (!this.contextMenuTarget) return;

    const nodeId = this.contextMenuTarget;
    const node = this.treeService.findNode(nodeId);
    if (!node) return;

    if (confirm(`Are you sure you want to delete "${node.name}"?`)) {
      if ('method' in node) {
        this.treeService.deleteRequest(nodeId);
      } else if ('folders' in node && 'requests' in node) {
        if (this.treeService.findParentNode(nodeId)) {
          this.treeService.deleteFolder(nodeId);
        } else {
          this.treeService.deleteCollection(nodeId);
        }
      }
    }

    this.contextMenuTarget = null;
  }

  onContextMenuAddFolder(): void {
    if (!this.contextMenuTarget) return;

    // Store the target in a local variable since we'll clear the context menu
    const parentId = this.contextMenuTarget;

    this.modalService.openFolderModal().subscribe(result => {
      if (result) {
        const folder: Folder = {
          id: this.treeService.generateId(),
          name: result.name,
          isFavourite: false,
          folders: [],
          requests: []
        };
        this.treeService.addFolder(parentId, folder);
      }
      // Clear context menu target after modal closes (whether user saves or cancels)
      this.contextMenuTarget = null;
    });
  }

  onContextMenuAddRequest(): void {
    if (!this.contextMenuTarget) return;

    // Store the target in a local variable since we'll clear the context menu
    const parentId = this.contextMenuTarget;

    this.modalService.openRequestModal().subscribe(result => {
      if (result) {
        const request: ICollectionRequest = {
          id: this.treeService.generateId(),
          name: result.name,
          method: result.method,
          url: result.url,
          headers: result.headers,
          body: result.body
        };
        this.treeService.addRequest(parentId, request);
      }
      // Clear context menu target after modal closes (whether user saves or cancels)
      this.contextMenuTarget = null;
    });
  }

  isNodeExpanded(nodeId: string): boolean {
    return this.treeService.isNodeExpanded(nodeId);
  }

  getNodeType(nodeId: string): 'collection' | 'folder' | 'request' {
    return this.treeService.getNodeType(nodeId);
  }
}