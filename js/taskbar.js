export function initTaskbar() {
  const startButton = document.getElementById('start-button');
  const startMenuDropdown = document.getElementById('start-menu-dropdown');

  if (startButton && startMenuDropdown) {
    startButton.addEventListener('click', (e) => {
      e.stopPropagation();
      startMenuDropdown.classList.toggle('open');
    });

    // Close the start menu if clicking outside of it
    document.addEventListener('click', (e) => {
      if (!startMenuDropdown.contains(e.target) && !startButton.contains(e.target)) {
        startMenuDropdown.classList.remove('open');
      }
    });
  }
}