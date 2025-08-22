  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImage");
  const closeBtn = document.getElementsByClassName("close")[0];

  document.querySelectorAll(".crew-member img").forEach(img => {
    img.addEventListener("click", () => {
      modal.style.display = "block";
      modalImg.src = img.src;
      modalImg.alt = img.alt || '';
    });
  });

  closeBtn.onclick = function () {
    modal.style.display = "none";
  }

  window.onclick = function (event) {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  }
  document.querySelector('a[href="#logout"]').addEventListener('click', function(e) {
    e.preventDefault();
    alert("You have been logged out.");
    // You can also redirect or clear sessionStorage/localStorage here
  });
  document.getElementById('logoutLink').addEventListener('click', function(e) {
    e.preventDefault();
    
    // Show the logout image
    document.getElementById('logoutImage').style.display = 'block';
    
    // Optional: hide the nav bar or show a message
    alert("You have been logged out.");
  });
  // Show and hide elements
function goToLogin() {
  document.getElementById("landingPage").style.display = "none";
  document.getElementById("mainContainer").style.display = "flex";
}

function showRegister() {
  document.getElementById("registerModal").style.display = "block";
}

function closeModal() {
  document.getElementById("registerModal").style.display = "none";
}

// Handle registration
function handleRegister(event) {
  event.preventDefault();

  const form = event.target;
  const name = form.querySelector('input[type="text"]').value.trim();
  const email = form.querySelectorAll('input[type="email"]')[0].value.trim();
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

  // Check if user already exists
  let users = JSON.parse(localStorage.getItem("users") || "[]");
  if (users.find(user => user.email === email)) {
    alert("User already registered.");
    return false;
  }

  // Save new user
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

  let users = JSON.parse(localStorage.getItem("users") || "[]");
  const foundUser = users.find(user => user.email === email && user.password === password);

  if (foundUser) {
    alert(`Welcome, ${foundUser.name}! Redirecting to dashboard...`);
    window.location.href = "dashboard.html"; // redirect
  } else {
    alert("Invalid email or password.");
  }

  return false;
}
