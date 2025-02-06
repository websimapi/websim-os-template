// File Explorer Implementation with a simulated file system structure.
// Directories: My Computer, All Programs, Documents, Recycle Bin.
let currentZIndex = 10;
function getNextZIndex() {
  currentZIndex++;
  return currentZIndex;
}

const fileSystem = {
  mycomputer: {
    name: 'My Computer',
    type: 'directory',
    contents: {
      'Local Disk (C:)': {
        name: 'Local Disk (C:)',
        type: 'directory',
        contents: {
          'Program Files': { name: 'Program Files', type: 'directory', contents: {} },
          'Users': { name: 'Users', type: 'directory', contents: {} },
          'Windows': { name: 'Windows', type: 'directory', contents: {} }
        }
      },
      'Local Disk (D:)': {
        name: 'Local Disk (D:)',
        type: 'directory',
        contents: {
          'Software': { name: 'Software', type: 'directory', contents: {} },
          'Games': { name: 'Games', type: 'directory', contents: {} }
        }
      },
      'Network Drives': {
        name: 'Network Drives',
        type: 'directory',
        contents: {}
      }
    }
  },
  allprograms: {
    name: 'All Programs',
    type: 'directory',
    contents: {
      'Program 1': { name: 'Program 1', type: 'file' },
      'Program 2': { name: 'Program 2', type: 'file' },
      'Program 3': { name: 'Program 3', type: 'file' }
    }
  },
  documents: {
    name: 'Documents',
    type: 'directory',
    contents: {
      'Document1.txt': { name: 'Document1.txt', type: 'file' },
      'Document2.txt': { name: 'Document2.txt', type: 'file' },
      'Document3.txt': { name: 'Document3.txt', type: 'file' }
    }
  },
  recyclebin: {
    name: 'Recycle Bin',
    type: 'directory',
    contents: {}
  }
};

export function openExplorerWindow(appType) {
  // Determine the root folder based on the appType.
  let rootFolder = fileSystem[appType];
  if (!rootFolder) {
    rootFolder = {
      name: 'File Explorer',
      type: 'directory',
      contents: { 'No Content': { name: 'No Content', type: 'file' } }
    };
  }

  // Create the explorer window element.
  const explorerWindow = document.createElement('div');
  explorerWindow.classList.add('explorer-window');
  explorerWindow.style.left = Math.random() * 200 + 50 + 'px';
  explorerWindow.style.top = Math.random() * 100 + 50 + 'px';
  explorerWindow.style.zIndex = getNextZIndex();

  // Build the initial HTML structure: header, breadcrumb, and main content area.
  explorerWindow.innerHTML = `
    <div class="explorer-header">
      <span class="explorer-title">${rootFolder.name}</span>
      <div class="explorer-controls">
        <button class="up-button" title="Up">↑</button>
        <button class="window-close" title="Close">X</button>
      </div>
    </div>
    <div class="explorer-breadcrumb"></div>
    <div class="explorer-content"></div>
  `;
  document.body.appendChild(explorerWindow);

  // Implement drag functionality for the explorer window.
  const header = explorerWindow.querySelector('.explorer-header');
  let offsetX = 0, offsetY = 0, isDragging = false;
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
    explorerWindow.style.left = (e.clientX - offsetX) + 'px';
    explorerWindow.style.top = (e.clientY - offsetY) + 'px';
  }

  // Explorer window state: a navigation path array holding folder objects.
  let currentPath = [{ key: appType, folder: rootFolder }];

  // Cache DOM elements for dynamic updates.
  const titleElem = explorerWindow.querySelector('.explorer-title');
  const breadcrumbElem = explorerWindow.querySelector('.explorer-breadcrumb');
  const contentElem = explorerWindow.querySelector('.explorer-content');
  const upButton = explorerWindow.querySelector('.up-button');
  const closeButton = explorerWindow.querySelector('.window-close');

  // Close action.
  closeButton.addEventListener('click', () => {
    explorerWindow.remove();
  });

  // "Up" button functionality: navigate to the parent folder if possible.
  upButton.addEventListener('click', () => {
    if (currentPath.length > 1) {
      currentPath.pop();
      renderCurrentFolder();
    }
  });

  // Render the current folder view.
  function renderCurrentFolder() {
    const currentFolder = currentPath[currentPath.length - 1].folder;
    // Update header title.
    titleElem.textContent = currentFolder.name;
    // Update breadcrumb navigation.
    breadcrumbElem.innerHTML = '';
    currentPath.forEach((pathItem, index) => {
      const span = document.createElement('span');
      span.textContent = pathItem.folder.name;
      span.classList.add('breadcrumb-item');
      span.style.cursor = 'pointer';
      span.addEventListener('click', () => {
        currentPath = currentPath.slice(0, index + 1);
        renderCurrentFolder();
      });
      breadcrumbElem.appendChild(span);
      if (index < currentPath.length - 1) {
        const separator = document.createElement('span');
        separator.textContent = ' > ';
        breadcrumbElem.appendChild(separator);
      }
    });
    // Render folder contents.
    contentElem.innerHTML = '';
    const entries = currentFolder.contents;
    const keys = Object.keys(entries);
    if (keys.length === 0) {
      const emptyMsg = document.createElement('div');
      emptyMsg.classList.add('empty-folder');
      emptyMsg.textContent = 'This folder is empty.';
      contentElem.appendChild(emptyMsg);
    } else {
      keys.forEach(key => {
        const item = entries[key];
        const itemElem = document.createElement('div');
        itemElem.classList.add('explorer-item');
        itemElem.dataset.type = item.type;
        itemElem.dataset.name = item.name;
        itemElem.innerHTML = getIconSVG(item.type) + `<span class="item-label">${item.name}</span>`;
        // On double-click: navigate into directories or attempt to "open" files.
        itemElem.addEventListener('dblclick', () => {
          if (item.type === 'directory') {
            currentPath.push({ key: key, folder: item });
            renderCurrentFolder();
          } else {
            alert('Opening file: ' + item.name);
          }
        });
        contentElem.appendChild(itemElem);
      });
    }
  }

  // Initial rendering of the root folder.
  renderCurrentFolder();

  // Helper function to generate SVG icons based on the item type.
  function getIconSVG(type) {
    if (type === 'directory') {
      return `<svg class="explorer-icon" width="32" height="32" viewBox="0 0 64 64">
        <path d="M8 16h20l6 8h22v24H8z" fill="#FDB813"></path>
      </svg>`;
    } else {
      return `<svg class="explorer-icon" width="32" height="32" viewBox="0 0 64 64">
        <rect x="16" y="12" width="32" height="40" fill="#fff" stroke="#000"></rect>
        <polyline points="16,12 32,24 48,12" fill="none" stroke="#000"></polyline>
      </svg>`;
    }
  }
}

export function initExplorerTriggers() {
  // Attach double-click events for desktop icons.
  const desktopIcons = document.querySelectorAll('.desktop-icon[data-type]');
  desktopIcons.forEach(icon => {
    icon.addEventListener('dblclick', () => {
      const appType = icon.getAttribute('data-type');
      openExplorerWindow(appType);
    });
  });

  // Attach click events for start menu items that launch Explorer windows.
  const startMenuItems = document.querySelectorAll('#start-menu-dropdown li[data-type]');
  startMenuItems.forEach(item => {
    item.addEventListener('click', () => {
      const appType = item.getAttribute('data-type');
      openExplorerWindow(appType);
      // Close the start menu after launching the Explorer.
      const startMenuDropdown = document.getElementById('start-menu-dropdown');
      startMenuDropdown.classList.remove('open');
    });
  });
}