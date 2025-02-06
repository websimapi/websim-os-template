export function initContextMenu() {
  // Create a custom context menu element and append it to the body
  const contextMenu = document.createElement('div');
  contextMenu.id = 'custom-context-menu';
  contextMenu.style.display = 'none';
  document.body.appendChild(contextMenu);

  function hideContextMenu() {
    contextMenu.style.display = 'none';
  }

  function showContextMenu(e, type) {
    // Define context menu items for different target types
    const menuItems = {
      desktop: [
        { label: 'Refresh', action: () => alert('Refresh clicked') },
        { label: 'New Folder', action: () => alert('New Folder clicked') }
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

    // Clear any previous content
    contextMenu.innerHTML = '';
    const ul = document.createElement('ul');

    menuItems[type].forEach(item => {
      const li = document.createElement('li');
      li.textContent = item.label;
      li.addEventListener('click', (event) => {
        event.stopPropagation();
        item.action();
        hideContextMenu();
      });
      ul.appendChild(li);
    });

    contextMenu.appendChild(ul);

    // Calculate position for the context menu
    let posX = e.clientX;
    let posY = e.clientY;
    const menuWidth = 150;
    const menuHeight = menuItems[type].length * 36; // approximate height per item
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