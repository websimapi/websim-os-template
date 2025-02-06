import { initDesktop } from './desktop.js';
import { initTaskbar } from './taskbar.js';

document.addEventListener('DOMContentLoaded', () => {
  initDesktop();
  initTaskbar();
});