export function openExplorerWindow(appType) {
  let title = '';
  let contentHtml = '';

  if (appType === 'mycomputer') {
    title = 'My Computer';
    contentHtml = `<ul>
      <li>Local Disk (C:)</li>
      <li>Local Disk (D:)</li>
      <li>Network Drives</li>
    </ul>`;
  } else if (appType === 'recyclebin') {
    title = 'Recycle Bin';
    contentHtml = `<p>The Recycle Bin is empty.</p>`;
  } else if (appType === 'allprograms') {
    title = 'All Programs';
    contentHtml = `<ul>
      <li>Program 1</li>
      <li>Program 2</li>
      <li>Program 3</li>
    </ul>`;
  } else if (appType === 'documents') {
    title = 'Documents';
    contentHtml = `<ul>
      <li>Document 1</li>
      <li>Document 2</li>
      <li>Document 3</li>
    </ul>`;
  } else {
    title = 'File Explorer';
    contentHtml = `<p>Content not available.</p>`;
  }

  // Create explorer window element
  const explorerWindow = document.createElement('div');
  explorerWindow.classList.add('explorer-window');
  // Position the window at a random offset to avoid stacking
  explorerWindow.style.left = Math.random() * 200 + 50 + 'px';
  explorerWindow.style.top = Math.random() * 100 + 50 + 'px';

  explorerWindow.innerHTML = `
    <div class="explorer-header">
      <span class="explorer-title">${title}</span>
      <button class="window-close">X</button>
    </div>
    <div class="explorer-content">
      ${contentHtml}
    </div>
  `;

  document.body.appendChild(explorerWindow);

  // Drag functionality for the explorer window
  const header = explorerWindow.querySelector('.explorer-header');
  let offsetX = 0;
  let offsetY = 0;
  let isDragging = false;

  header.addEventListener('mousedown', (e) => {
    isDragging = true;
    const rect = explorerWindow.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    explorerWindow.style.zIndex = getNextZIndex();
    e.preventDefault();
  });

  document.addEventListener('mousemove', moveWindow);
  document.addEventListener('mouseup', () => {
    isDragging = false;
  });

  function moveWindow(e) {
    if (!isDragging) return;
    explorerWindow.style.left = e.clientX - offsetX + 'px';
    explorerWindow.style.top = e.clientY - offsetY + 'px';
  }

  // Close button functionality
  const closeButton = explorerWindow.querySelector('.window-close');
  closeButton.addEventListener('click', () => {
    explorerWindow.remove();
  });
}

let currentZIndex = 10;
function getNextZIndex() {
  currentZIndex++;
  return currentZIndex;
}

export function initExplorerTriggers() {
  // Attach double-click events for desktop icons with file explorer functionality
  const desktopIcons = document.querySelectorAll('.desktop-icon[data-type]');
  desktopIcons.forEach(icon => {
    icon.addEventListener('dblclick', () => {
      const appType = icon.getAttribute('data-type');
      openExplorerWindow(appType);
    });
  });

  // Attach click events for start menu items that launch file explorer windows
  const startMenuItems = document.querySelectorAll('#start-menu-dropdown li[data-type]');
  startMenuItems.forEach(item => {
    item.addEventListener('click', () => {
      const appType = item.getAttribute('data-type');
      openExplorerWindow(appType);
      // Close the start menu after launching the explorer
      const startMenuDropdown = document.getElementById('start-menu-dropdown');
      startMenuDropdown.classList.remove('open');
    });
  });
}