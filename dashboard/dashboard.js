function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('active');
}

// When page loads
window.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  if (sidebar) sidebar.classList.remove('active');

  const searchInput = document.querySelector('.search-input');
  if (searchInput) {
    searchInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        toggleSearch();
      }
    });
  }
});

// Search function
function toggleSearch() {
  const inputField = document.querySelector('.search-input');
  const input = inputField.value.trim();

  if (input) {
    alert("Searching for: " + input);
  } else {
    alert("Please enter a search term.");
  }
}
