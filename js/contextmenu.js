import { openNotepadWindow } from './notepad.js';

function generateNewDocName() {
  const baseName = "New Document.txt";
  if (!localStorage.getItem("file:" + baseName)) {
    return baseName;
  }
  let i = 1;
  while (localStorage.getItem("file:" + `New Document (${i}).txt`)) {
    i++;
  }
  return `New Document (${i}).txt`;
}

export function initContextMenu() {
  // Create a custom context menu element and append it to the body
  const contextMenu = document.createElement('div');
  contextMenu.id = 'custom-context-menu';
  contextMenu.style.display = 'none';
  document.body.appendChild(contextMenu);

  function hideContextMenu() {
    contextMenu.style.display = 'none';
  }
  
  // Helper function to build menu recursively
  function buildMenu(items) {
    const ulElem = document.createElement('ul');
    items.forEach(item => {
      const liElem = document.createElement('li');
      liElem.textContent = item.label;
      if (item.submenu && Array.isArray(item.submenu)) {
        // Add arrow indicator for submenu
        const arrowSpan = document.createElement('span');
        arrowSpan.textContent = ' ▶';
        liElem.appendChild(arrowSpan);
        
        // Recursively build submenu
        const submenuElem = buildMenu(item.submenu);
        liElem.appendChild(submenuElem);
      } else {
        liElem.addEventListener('click', (event) => {
          event.stopPropagation();
          item.action && item.action();
          hideContextMenu();
        });
      }
      ulElem.appendChild(liElem);
    });
    return ulElem;
  }

  function showContextMenu(e, type) {
    // Define context menu items for different target types
    const menuItems = {
      desktop: [
        { label: 'Create Launcher', action: () => alert('Create Launcher clicked') },
        { label: 'Create URL Link', action: () => alert('Create URL Link clicked') },
        { label: 'Create Folder', action: () => alert('Create Folder clicked') },
        { 
          label: 'Create Document', 
          submenu: [
            { label: 'Empty File', action: () => {
                const newFileName = generateNewDocName();
                openNotepadWindow(newFileName);
              } }
          ]
        },
        { label: 'Desktop Settings', action: () => alert('Desktop Settings clicked') }
      ],
      icon: [
        { label: 'Open', action: () => alert('Open clicked') },
        { label: 'Properties', action: () => alert('Properties clicked') },
        { label: 'Delete', action: () => alert('Delete clicked') }
      ],
      taskbar: [
        { label: 'Taskbar Settings', action: () => alert('Taskbar Settings clicked') },
        { label: 'Lock Taskbar', action: () => alert('Lock Taskbar clicked') }
      ]
    };

    // Clear previous context menu content and build new menu
    contextMenu.innerHTML = '';
    const menu = buildMenu(menuItems[type]);
    contextMenu.appendChild(menu);

    // Calculate position for the context menu
    let posX = e.clientX;
    let posY = e.clientY;
    const menuWidth = 150;
    const itemCount = menuItems[type].length;
    const menuHeight = itemCount * 36; // approximate height per item
    if (posX + menuWidth > window.innerWidth) {
      posX = window.innerWidth - menuWidth - 5;
    }
    if (posY + menuHeight > window.innerHeight) {
      posY = window.innerHeight - menuHeight - 5;
    }
    contextMenu.style.left = posX + 'px';
    contextMenu.style.top = posY + 'px';
    contextMenu.style.display = 'block';
  }

  // Attach context menu event listener to desktop background
  const desktop = document.getElementById('desktop');
  if (desktop) {
    desktop.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      e.stopPropagation();
      showContextMenu(e, 'desktop');
    });
  }

  // Attach context menu event listener to each desktop icon
  const icons = document.querySelectorAll('.desktop-icon');
  icons.forEach(icon => {
    icon.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      e.stopPropagation();
      showContextMenu(e, 'icon');
    });
  });

  // Attach context menu event listener to the taskbar
  const taskbar = document.getElementById('taskbar');
  if (taskbar) {
    taskbar.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      e.stopPropagation();
      showContextMenu(e, 'taskbar');
    });
  }

  // Hide the custom context menu on any left click or scroll event
  document.addEventListener('click', hideContextMenu);
  window.addEventListener('scroll', hideContextMenu);
}