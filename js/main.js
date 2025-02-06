import { initDesktop } from './desktop.js';
import { initTaskbar } from './taskbar.js';
import { initContextMenu } from './contextmenu.js';

document.addEventListener('DOMContentLoaded', () => {
  initDesktop();
  initTaskbar();
  initContextMenu();
});