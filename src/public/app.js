// Search elements
const searchInput = document.getElementById('searchInput');
const resultsList = document.getElementById('resultsList');
const noResults = document.getElementById('noResults');

// Login elements
const loginSection = document.getElementById('loginSection');
const appSection = document.getElementById('appSection');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginButton = document.getElementById('loginButton');
const loginMessage = document.getElementById('loginMessage');

// Tab elements
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

function filterList(query) {
  const items = Array.from(resultsList.querySelectorAll('li'));
  const normalized = query.trim().toLowerCase();
  let visibleCount = 0;

  items.forEach((item) => {
    const text = item.dataset.item.toLowerCase();
    if (!normalized || text.includes(normalized)) {
      item.style.display = '';
      visibleCount += 1;
    } else {
      item.style.display = 'none';
    }
  });

  if (visibleCount === 0) {
    noResults.classList.remove('hidden');
  } else {
    noResults.classList.add('hidden');
  }
}

// Login behavior: accept any non-empty username and password as "valid" for demo purposes.
function handleLogin() {
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (!username || !password) {
    loginMessage.textContent = 'Please enter username and password.';
    loginMessage.classList.remove('success');
    loginMessage.classList.add('error');
    return;
  }

  loginMessage.textContent = 'Login successful.';
  loginMessage.classList.remove('error');
  loginMessage.classList.add('success');

  // Reveal application section with tabs and hide login form
  loginSection.classList.add('hidden');
  appSection.classList.remove('hidden');
}

// Tab navigation
function activateTab(tabName) {
  tabButtons.forEach((button) => {
    const isActive = button.dataset.tab === tabName;
    button.classList.toggle('active', isActive);
  });

  tabContents.forEach((panel) => {
    const isActive = panel.id === `tab-${tabName}`;
    panel.classList.toggle('active', isActive);
  });
}

if (loginButton) {
  loginButton.addEventListener('click', handleLogin);
}

tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activateTab(button.dataset.tab);
  });
});

if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    filterList(e.target.value);
  });
}

// Expose for tests (optional)
window.__filterList = filterList;
