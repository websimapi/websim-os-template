import { initDesktop } from './desktop.js';
import { initTaskbar } from './taskbar.js';
import { initContextMenu } from './contextmenu.js';
import { initExplorerTriggers } from './explorer.js';

document.addEventListener('DOMContentLoaded', () => {
  initDesktop();
  initTaskbar();
  initContextMenu();
  initExplorerTriggers();
});