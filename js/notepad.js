export function openNotepadWindow(fileName) {
  const notepadWindow = document.createElement('div');
  notepadWindow.classList.add('notepad-window');
  // Set a random starting position
  notepadWindow.style.left = Math.random() * 200 + 50 + 'px';
  notepadWindow.style.top = Math.random() * 100 + 50 + 'px';
  // Simple z-index bump using timestamp
  notepadWindow.style.zIndex = Date.now();

  notepadWindow.innerHTML = `
    <div class="notepad-header">
      <span class="notepad-title">Notepad - ${fileName}</span>
      <div class="notepad-controls">
        <button class="notepad-close" title="Close">X</button>
      </div>
    </div>
    <div class="notepad-body">
      <textarea class="notepad-textarea"></textarea>
    </div>
    <div class="notepad-footer">
      <button class="notepad-save">Save</button>
    </div>
  `;
  document.body.appendChild(notepadWindow);

  const storageKey = "file:" + fileName;
  const savedContent = localStorage.getItem(storageKey);
  const textarea = notepadWindow.querySelector('.notepad-textarea');
  textarea.value = savedContent ? savedContent : '';

  // Save functionality
  const saveButton = notepadWindow.querySelector('.notepad-save');
  saveButton.addEventListener('click', () => {
    localStorage.setItem(storageKey, textarea.value);
    alert('File saved!');
  });

  // Close functionality
  const closeButton = notepadWindow.querySelector('.notepad-close');
  closeButton.addEventListener('click', () => {
    notepadWindow.remove();
  });

  // Make the notepad window draggable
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