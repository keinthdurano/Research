/* js/app.js – Core UI logic and simple auth for CitizenWatch */

// ---- Constants ----
const ROLE_USER = "user";
const ROLE_ADMIN = "admin";
const ADMIN_PASSWORD = "admin123"; // simple hard‑coded password (replace in production)

// ---- State ----
let currentRole = null;

// ---- Helper Functions ----
function showElement(el) { if (el) el.style.display = "block"; }
function hideElement(el) { if (el) el.style.display = "none"; }
function toggleClass(el, cls, force) { if (!el) return; el.classList.toggle(cls, force); }

// ---- Auth UI ----
 // ---- Auth UI ----
function initLogin() {
  const overlay = document.getElementById("loginModal");
  const loginUserBtn = document.getElementById("loginUserBtn");
  const showAdminBtn = document.getElementById("showAdminBtn");
  const adminSection = document.getElementById("adminLoginSection");
  const adminPwdInput = document.getElementById("adminPassword");
  const loginAdminBtn = document.getElementById("loginAdminBtn");

  // User login
  loginUserBtn.addEventListener("click", () => {
    currentRole = ROLE_USER;
    localStorage.setItem("citizenwatchRole", currentRole);
    hideElement(overlay);
    initApp();
  });

  // Show admin password field
  showAdminBtn.addEventListener("click", () => {
    adminSection.style.display = "block";
  });

  // Admin login
  loginAdminBtn.addEventListener("click", () => {
    const pwd = adminPwdInput.value;
    if (pwd !== ADMIN_PASSWORD) {
      alert("Incorrect admin password.");
      return;
    }
    currentRole = ROLE_ADMIN;
    localStorage.setItem("citizenwatchRole", currentRole);
    hideElement(overlay);
    initApp();
  });
}


// ---- Main App Init (post‑login) ----
function initApp() {
  // Initialize Lucide icons
  if (window.lucide) lucide.createIcons();

  // Sidebar toggle
  const sidebar = document.getElementById("sidebar");
  const sidebarToggle = document.getElementById("sidebarToggle");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const toggleSidebar = () => toggleClass(sidebar, "open", true);
  const closeSidebar = () => toggleClass(sidebar, "open", false);
  if (sidebarToggle) sidebarToggle.onclick = toggleSidebar;
  if (mobileMenuBtn) mobileMenuBtn.onclick = toggleSidebar;

  // Navigation handling
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach(item => {
    item.addEventListener("click", e => {
      e.preventDefault();
      const view = item.dataset.view;
      document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
      document.getElementById(`view-${view}`).classList.add("active");
      // Update active nav styling
      navItems.forEach(i => i.classList.remove("active"));
      item.classList.add("active");
      // Update page title
      const pageTitle = document.getElementById("pageTitle");
      if (pageTitle) pageTitle.textContent = item.textContent.trim();
    });
  });

  // Role‑specific UI tweaks – for demo we only change the user chip text
  const userName = document.getElementById("userName");
  const userRole = document.getElementById("userRole");
  if (userName) userName.textContent = currentRole === ROLE_ADMIN ? "Admin" : "Citizen";
  if (userRole) userRole.textContent = currentRole === ROLE_ADMIN ? "Admin Mode" : "Reporting Mode";

  // Additional admin‑only features could be added here (e.g., extra nav items)
}

// ---- Startup ----
window.addEventListener("DOMContentLoaded", () => {
  // Check stored role
  const storedRole = localStorage.getItem("citizenwatchRole");
  if (storedRole) {
    currentRole = storedRole;
    hideElement(document.getElementById("loginOverlay"));
    initApp();
  } else {
    // Show login overlay
    showElement(document.getElementById("loginOverlay"));
    initLogin();
  }
});
