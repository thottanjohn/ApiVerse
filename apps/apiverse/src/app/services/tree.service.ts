import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Collection, Folder, ICollectionRequest, isCollectionRequest } from '../models';

@Injectable({
  providedIn: 'root'
})
export class TreeService {
  private collections = new BehaviorSubject<Collection[]>([
    {
      id: this.generateId(),
      name: 'User API',
      isFavourite: true,
      folders: [
        {
          id: this.generateId(),
          name: 'Auth',
          isFavourite: false,
          folders: [],
          requests: [
            {
              id: this.generateId(),
              name: 'Login',
              method: 'POST',
              url: 'https://api.example.com/login',
              headers: { 'Content-Type': 'application/json' },
              body: '{"username": "test", "password": "1234"}'
            }
          ]
        }
      ],
      requests: [
        {
          id: this.generateId(),
          name: 'Get All Users',
          method: 'GET',
          url: 'https://api.example.com/users',
          headers: {},
        }
      ]
    }
  ]);

  collections$ = this.collections.asObservable();
  private expandedNodes = new Set<string>();

  generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  getCollections(): Collection[] {
    return this.collections.value;
  }

  addCollection(collection: Collection): void {
    const current = this.collections.value;
    this.collections.next([...current, collection]);
  }

  updateCollection(collectionId: string, updates: Partial<Collection>): void {
    const collections = this.collections.value.map(collection => 
      collection.id === collectionId ? { ...collection, ...updates } : collection
    );
    this.collections.next(collections);
  }

  deleteCollection(collectionId: string): void {
    const collections = this.collections.value.filter(collection => collection.id !== collectionId);
    this.collections.next(collections);
  }

  addFolder(parentId: string, folder: Folder): void {
    const collections = this.collections.value;
    this.updateNodeRecursive(collections, parentId, (node: any) => {
      if (!node.folders) node.folders = [];
      node.folders.push(folder);
      return node;
    });
    this.collections.next([...collections]);
  }

  updateFolder(folderId: string, updates: Partial<Folder>): void {
    const collections = this.collections.value;
    this.updateNodeRecursive(collections, folderId, (node: any) => ({ ...node, ...updates }));
    this.collections.next([...collections]);
  }

  deleteFolder(folderId: string): void {
    const collections = this.collections.value;
    this.deleteNodeRecursive(collections, folderId);
    this.collections.next([...collections]);
  }

  addRequest(parentId: string, request: ICollectionRequest): void {
    const collections = this.collections.value;
    this.updateNodeRecursive(collections, parentId, (node: any) => {
      if (!node.requests) node.requests = [];
      node.requests.push(request);
      return node;
    });
    this.collections.next([...collections]);
  }

  updateRequest(requestId: string, updates: Partial<ICollectionRequest>): void {
    const collections = this.collections.value;
    this.updateNodeRecursive(collections, requestId, (node: any) => ({ ...node, ...updates }));
    this.collections.next([...collections]);
  }

  deleteRequest(requestId: string): void {
    const collections = this.collections.value;
    this.deleteNodeRecursive(collections, requestId);
    this.collections.next([...collections]);
  }

  toggleFavorite(nodeId: string): void {
    const collections = this.collections.value;
    this.updateNodeRecursive(collections, nodeId, (node: any) => {
      // Only toggle favorite for collections and folders, not requests
      if (isCollectionRequest(node)) return node;
      return {
        ...node,
        isFavourite: !node.isFavourite
      };
    });
    this.collections.next([...collections]);
  }

  toggleNodeExpansion(nodeId: string): void {
    if (this.expandedNodes.has(nodeId)) {
      this.expandedNodes.delete(nodeId);
    } else {
      this.expandedNodes.add(nodeId);
    }
  }

  isNodeExpanded(nodeId: string): boolean {
    return this.expandedNodes.has(nodeId);
  }

  private updateNodeRecursive(nodes: any[], nodeId: string, updateFn: (node: any) => any): boolean {
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i].id === nodeId) {
        nodes[i] = updateFn(nodes[i]);
        return true;
      }
      
      if (nodes[i].folders) {
        if (this.updateNodeRecursive(nodes[i].folders, nodeId, updateFn)) {
          return true;
        }
      }
      
      if (nodes[i].requests) {
        if (this.updateNodeRecursive(nodes[i].requests, nodeId, updateFn)) {
          return true;
        }
      }
    }
    return false;
  }

  private deleteNodeRecursive(nodes: any[], nodeId: string): boolean {
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i].id === nodeId) {
        nodes.splice(i, 1);
        return true;
      }
      
      if (nodes[i].folders) {
        if (this.deleteNodeRecursive(nodes[i].folders, nodeId)) {
          return true;
        }
      }
      
      if (nodes[i].requests) {
        if (this.deleteNodeRecursive(nodes[i].requests, nodeId)) {
          return true;
        }
      }
    }
    return false;
  }

  findNode(nodeId: string, nodes: any[] = this.collections.value): any {
    for (const node of nodes) {
      if (node.id === nodeId) return node;
      
      if (node.folders) {
        const foundInFolders = this.findNode(nodeId, node.folders);
        if (foundInFolders) return foundInFolders;
      }
      
      if (node.requests) {
        const foundInRequests = this.findNode(nodeId, node.requests);
        if (foundInRequests) return foundInRequests;
      }
    }
    return null;
  }

  findParentNode(nodeId: string, nodes: any[] = this.collections.value, parent: any = null): any {
    for (const node of nodes) {
      if (node.id === nodeId) return parent;
      
      if (node.folders) {
        const found = this.findParentNode(nodeId, node.folders, node);
        if (found) return found;
      }
      
      if (node.requests) {
        const found = this.findParentNode(nodeId, node.requests, node);
        if (found) return found;
      }
    }
    return null;
  }

  getNodeType(nodeId: string): 'collection' | 'folder' | 'request' {
    const node = this.findNode(nodeId);
    if (!node) return 'collection';

    if (isCollectionRequest(node)) return 'request';
    if (this.findParentNode(nodeId)) return 'folder';
    return 'collection';
  }
}