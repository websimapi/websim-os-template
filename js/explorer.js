// File Explorer Implementation with a true file explorer UI that features a left sidebar navigation.
let currentZIndex = 10;
function getNextZIndex() {
  currentZIndex++;
  return currentZIndex;
}

export function openExplorerWindow(appType) {
  // True file system structure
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

  // Determine the initial folder based on the icon/appType clicked.
  const initialFolder = fileSystem[appType] || {
    name: appType,
    type: 'directory',
    contents: {}
  };

  // Create the explorer window element.
  const explorerWindow = document.createElement('div');
  explorerWindow.classList.add('explorer-window');
  explorerWindow.style.left = Math.random() * 200 + 50 + 'px';
  explorerWindow.style.top = Math.random() * 100 + 50 + 'px';
  explorerWindow.style.zIndex = getNextZIndex();

  explorerWindow.innerHTML = `
    <div class="explorer-header">
      <span class="explorer-title">File Explorer</span>
      <div class="explorer-controls">
        <button class="window-close" title="Close">X</button>
      </div>
    </div>
    <div class="explorer-body">
      <div class="explorer-sidebar">
        <!-- Sidebar tree will be injected here -->
      </div>
      <div class="explorer-main">
        <div class="explorer-breadcrumb"></div>
        <div class="explorer-content"></div>
      </div>
    </div>
  `;
  document.body.appendChild(explorerWindow);

  // Implement dragging for the explorer window.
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

  // Close button functionality.
  const closeButton = explorerWindow.querySelector('.window-close');
  closeButton.addEventListener('click', () => {
    explorerWindow.remove();
  });

  // Initialize current folder and navigation path.
  let currentFolder = initialFolder;
  let currentPath = [initialFolder];

  // Recursive function to build a sidebar tree of directories.
  function buildSidebarTreeWithPath(items, parentPath = []) {
    const ul = document.createElement('ul');
    Object.values(items).forEach(item => {
      if (item.type === 'directory') {
        const li = document.createElement('li');
        li.textContent = item.name;
        const newPath = [...parentPath, item];
        li.addEventListener('click', (e) => {
          e.stopPropagation();
          currentFolder = item;
          currentPath = newPath;
          renderCurrentFolder();
        });
        if (item.contents && Object.keys(item.contents).length > 0) {
          const nestedTree = buildSidebarTreeWithPath(item.contents, newPath);
          if (nestedTree.childNodes.length > 0) {
            li.appendChild(nestedTree);
          }
        }
        ul.appendChild(li);
      }
    });
    return ul;
  }

  // Inject the sidebar tree using the whole fileSystem.
  const sidebarElem = explorerWindow.querySelector('.explorer-sidebar');
  sidebarElem.appendChild(buildSidebarTreeWithPath(fileSystem));

  // References for breadcrumb and main content area.
  const breadcrumbElem = explorerWindow.querySelector('.explorer-breadcrumb');
  const contentElem = explorerWindow.querySelector('.explorer-content');

  // Render the current folder view.
  function renderCurrentFolder() {
    // Build and update breadcrumb navigation.
    breadcrumbElem.innerHTML = '';
    currentPath.forEach((folder, index) => {
      const crumb = document.createElement('span');
      crumb.textContent = folder.name;
      crumb.style.cursor = 'pointer';
      crumb.addEventListener('click', () => {
        currentFolder = folder;
        currentPath = currentPath.slice(0, index + 1);
        renderCurrentFolder();
      });
      breadcrumbElem.appendChild(crumb);
      if (index < currentPath.length - 1) {
        const separator = document.createElement('span');
        separator.textContent = ' > ';
        breadcrumbElem.appendChild(separator);
      }
    });

    // Update the content area with folder contents.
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
        if (item.type === 'directory') {
          itemElem.addEventListener('dblclick', () => {
            currentFolder = item;
            currentPath.push(item);
            renderCurrentFolder();
          });
        } else {
          itemElem.addEventListener('dblclick', () => {
            alert('Opening file: ' + item.name);
          });
        }
        contentElem.appendChild(itemElem);
      });
    }
  }

  // Initial render of the explorer window.
  renderCurrentFolder();

  // Helper function to generate SVG icons.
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
  // Attach double-click events for desktop icons to launch File Explorer.
  const desktopIcons = document.querySelectorAll('.desktop-icon[data-type]');
  desktopIcons.forEach(icon => {
    icon.addEventListener('dblclick', () => {
      const appType = icon.getAttribute('data-type');
      openExplorerWindow(appType);
    });
  });

  // Attach click events for start menu items that open File Explorer windows.
  const startMenuItems = document.querySelectorAll('#start-menu-dropdown li[data-type]');
  startMenuItems.forEach(item => {
    item.addEventListener('click', () => {
      const appType = item.getAttribute('data-type');
      openExplorerWindow(appType);
      const startMenuDropdown = document.getElementById('start-menu-dropdown');
      startMenuDropdown.classList.remove('open');
    });
  });
}