export function openNotepadWindow(fileName) {
  const notepadWindow = document.createElement('div');
  notepadWindow.classList.add('notepad-window');
  // Set a random starting position
  notepadWindow.style.left = Math.random() * 200 + 50 + 'px';
  notepadWindow.style.top = Math.random() * 100 + 50 + 'px';
  // Simple z-index bump using timestamp
  notepadWindow.style.zIndex = Date.now();

  // Updated Notepad markup with a top menu bar including Save and Exit
  notepadWindow.innerHTML = `
    <div class="notepad-header">
      <span class="notepad-title">Notepad - ${fileName}</span>
      <div class="notepad-controls">
        <button class="notepad-close" title="Close">X</button>
      </div>
    </div>
    <div class="notepad-menubar">
      <button class="notepad-menu-save">Save</button>
      <button class="notepad-menu-exit">Exit</button>
    </div>
    <div class="notepad-body">
      <textarea class="notepad-textarea"></textarea>
    </div>
  `;
  document.body.appendChild(notepadWindow);

  const storageKey = "file:" + fileName;
  const savedContent = localStorage.getItem(storageKey);
  const textarea = notepadWindow.querySelector('.notepad-textarea');
  textarea.value = savedContent ? savedContent : '';

  // Save functionality using the top menu Save button
  const saveMenuButton = notepadWindow.querySelector('.notepad-menu-save');
  saveMenuButton.addEventListener('click', () => {
    localStorage.setItem(storageKey, textarea.value);
    alert('File saved!');
  });

  // Exit functionality using the top menu Exit button
  const exitMenuButton = notepadWindow.querySelector('.notepad-menu-exit');
  exitMenuButton.addEventListener('click', () => {
    notepadWindow.remove();
  });

  // Also hook up the close button in the header for quick closing
  const closeButton = notepadWindow.querySelector('.notepad-close');
  closeButton.addEventListener('click', () => {
    notepadWindow.remove();
  });

  // Make the notepad window draggable using the header
  const header = notepadWindow.querySelector('.notepad-header');
  let offsetX = 0, offsetY = 0, isDragging = false;
  header.addEventListener('mousedown', (e) => {
    isDragging = true;
    const rect = notepadWindow.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    notepadWindow.style.zIndex = Date.now();
    e.preventDefault();
  });
  document.addEventListener('mousemove', moveWindow);
  document.addEventListener('mouseup', () => {
    isDragging = false;
  });
  function moveWindow(e) {
    if (!isDragging) return;
    notepadWindow.style.left = (e.clientX - offsetX) + 'px';
    notepadWindow.style.top = (e.clientY - offsetY) + 'px';
  }
}