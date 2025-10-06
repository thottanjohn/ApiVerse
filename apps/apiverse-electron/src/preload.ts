import { contextBridge } from 'electron';

// Expose safe APIs to the renderer if you need
contextBridge.exposeInMainWorld('electronAPI', {
  ping: () => 'pong'
});
