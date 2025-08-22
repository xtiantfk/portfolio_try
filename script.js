// Show main container (login) from landing page
function goToLogin() {
  document.getElementById("landingPage").style.display = "none";
  document.getElementById("mainContainer").style.display = "flex";
}

// Show register modal
function showRegister() {
  document.getElementById("registerModal").style.display = "flex";
}

// Close modal
function closeModal() {
  document.getElementById("registerModal").style.display = "none";
}

// Handle registration
function handleRegister(event) {
  event.preventDefault();

  const form = event.target;
  const name = form.querySelector('input[type="text"]').value.trim();
  const email = form.querySelector('input[type="email"]').value.trim();
  const password = form.querySelectorAll('input[type="password"]')[0].value;
  const confirmPassword = form.querySelectorAll('input[type="password"]')[1].value;
  const termsAccepted = form.querySelector('input[type="checkbox"]').checked;

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return false;
  }

  if (!termsAccepted) {
    alert("You must accept the terms.");
    return false;
  }

  let users = JSON.parse(localStorage.getItem("users") || "[]");
  if (users.find(user => user.email === email)) {
    alert("User already registered.");
    return false;
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful! You can now log in.");
  closeModal();
  return false;
}

// Handle login
function handleLogin(event) {
  event.preventDefault();

  const form = event.target;
  const email = form.querySelector('input[type="email"]').value.trim();
  const password = form.querySelector('input[type="password"]').value;

  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const foundUser = users.find(user => user.email === email && user.password === password);

  if (foundUser) {
    alert(`Welcome, ${foundUser.name}! Redirecting to dashboard...`);
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid email or password.");
  }

  return false;
}

// Click outside modal closes it
window.onclick = function (event) {
  const modal = document.getElementById("registerModal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};

// Drag modal functionality
function dragElement(elmnt) {
  const header = document.getElementById("modalHeader");
  let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;

  if (header) {
    header.style.cursor = "move";
    header.onmousedown = dragMouseDown;
  }

  function dragMouseDown(e) {
    e.preventDefault();
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e.preventDefault();
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;
    elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
    elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
    elmnt.style.position = "absolute";
    elmnt.style.margin = "0";
  }

  function closeDragElement() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}

// Initialize drag on modal box
document.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById("registerBox");
  if (box) dragElement(box);
});

// Sidebar toggle
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('active');
}

window.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.remove('active');
});

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('active');
  }

  window.addEventListener('DOMContentLoaded', () => {
    document.getElementById('sidebar').classList.remove('active');

    // Allow pressing Enter to trigger search
    const searchInput = document.querySelector('.search-input');
    searchInput.addEventListener('keydown', function(event) {
      if (event.key === 'Enter') {
        toggleSearch();
      }
    });
  });

  function toggleSearch() {
    const input = document.querySelector('.search-input').value.trim();

    if (input) {
      alert("Searching for: " + input);
      // You could also redirect like this:
      // window.location.href = "/search?q=" + encodeURIComponent(input);
    } else {
      alert("Please enter a search term.");
    }
  }