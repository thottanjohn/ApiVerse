export interface ICollectionRequest {
  id: string;
  name: string;
  method: string;
  url: string;
  headers: string | Record<string, string>;
  body?: string;
}

export interface Folder {
  id: string;
  name: string;
  isFavourite: boolean;
  folders: Folder[];
  requests: ICollectionRequest[];
}

export interface Collection {
  id: string;
  name: string;
  isFavourite: boolean;
  folders: Folder[];
  requests: ICollectionRequest[];
}

// Type guard functions
export function isCollectionRequest(node: TreeNode): node is ICollectionRequest {
  return 'method' in node;
}

export function isFolder(node: TreeNode): node is Folder {
  return 'folders' in node && !('method' in node);
}

export function isCollection(node: TreeNode): node is Collection {
  return 'folders' in node && !('method' in node) && !(node as any).parentId;
}

export type TreeNode = Collection | Folder | ICollectionRequest;

export interface TreeContextMenuEvent {
  nodeId: string;
  nodeType: 'collection' | 'folder' | 'request';
  x: number;
  y: number;
}

export interface ModalData {
  node?: TreeNode;
  parentNode?: TreeNode;
}