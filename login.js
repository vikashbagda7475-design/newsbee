/*
  ============================================================
  NEWSBEE - LOGIN JAVASCRIPT (login.js)
  File path: NewsBee/login/login.js

  Sections:
   1. Settings and category list
   2. AuthService  (the ONLY part that talks to storage - replace
                    it with real server calls in the future)
   3. Screen helpers (messages, switching forms)
   4. Form handlers (login, signup, forgot password)
   5. Start

  IMPORTANT: this is NOT secure authentication. Accounts live in
  the browser's localStorage and anyone using this browser can read
  them. A real login system needs a backend server.
  ============================================================
*/


// ========================================
// 1. SETTINGS AND CATEGORY LIST CODE START
// Keep this list the same as CATEGORIES in ../script.js
// ========================================
const KEYS = {
  users: "newsbee_users",
  session: "newsbee_session",
  theme: "newsbee_theme"
};
const CATEGORIES = [
  { id: "breaking", name: "Breaking News" },
  { id: "crime", name: "Crime News" },
  { id: "politics", name: "Politics" },
  { id: "technology", name: "Technology" },
  { id: "sports", name: "Sports" },
  { id: "education", name: "Education" },
  { id: "govexams", name: "Government Exams" },
  { id: "weather", name: "Weather" },
  { id: "business", name: "Business" },
  { id: "entertainment", name: "Entertainment" },
  { id: "science", name: "Science" },
  { id: "health", name: "Health" },
  { id: "national", name: "National News" },
  { id: "international", name: "International News" }
];
// ========================================
// 1. SETTINGS AND CATEGORY LIST CODE END
// ========================================


// ========================================
// 2. AUTH SERVICE CODE START
// Everything about accounts is inside this object.
// FUTURE BACKEND: rewrite each function to use fetch(), for example
//   signup  -> fetch("/api/signup", { method: "POST", body: ... })
//   login   -> fetch("/api/login",  { method: "POST", body: ... })
// Then make the handlers in section 4 use "await" (async/await).
// ========================================
const AuthService = {
  // NOT secure - only scrambles the password a little. A real server
  // must use a proper password hash (bcrypt/argon2). Same function is
  // in ../script.js (for Change Password).
  hashPassword: function (password) {
    return btoa(unescape(encodeURIComponent("newsbee:" + password)));
  },

  getUsers: function () {
    try {
      return JSON.parse(localStorage.getItem(KEYS.users)) || [];
    } catch (error) {
      return [];
    }
  },
  saveUsers: function (users) {
    localStorage.setItem(KEYS.users, JSON.stringify(users));
  },

  // Returns { ok: true } or { ok: false, message: "..." }
  signup: function (name, email, password, interests) {
    const users = this.getUsers();
    const exists = users.some(function (u) { return u.email === email; });
    if (exists) return { ok: false, message: "An account with this email already exists. Please login." };
    users.push({
      name: name,
      email: email,
      passwordHash: this.hashPassword(password),
      interests: interests,
      createdAt: new Date().toISOString()
    });
    this.saveUsers(users);
    return { ok: true };
  },

  login: function (email, password, remember) {
    const user = this.getUsers().find(function (u) { return u.email === email; });
    if (!user || user.passwordHash !== this.hashPassword(password)) {
      return { ok: false, message: "Wrong email or password." };
    }
    this.startSession(email, remember);
    return { ok: true };
  },

  // Remember Me = stays logged in after closing the browser (localStorage).
  // Not checked = logged in only until the tab/browser is closed (sessionStorage).
  startSession: function (email, remember) {
    localStorage.removeItem(KEYS.session);
    sessionStorage.removeItem(KEYS.session);
    if (remember) localStorage.setItem(KEYS.session, email);
    else sessionStorage.setItem(KEYS.session, email);
  },

  isLoggedIn: function () {
    const email = localStorage.getItem(KEYS.session) || sessionStorage.getItem(KEYS.session);
    // the session only counts if that account really exists
    return !!email && this.getUsers().some(function (u) { return u.email === email; });
  },

  // DEMO ONLY: a real reset must verify ownership of the email.
  resetPasswordDemo: function (email, newPassword) {
    const users = this.getUsers();
    const user = users.find(function (u) { return u.email === email; });
    if (!user) return { ok: false, message: "No account with this email was found in this browser." };
    user.passwordHash = this.hashPassword(newPassword);
    this.saveUsers(users);
    return { ok: true };
  }
};
// ========================================
// 2. AUTH SERVICE CODE END
// ========================================


// ========================================
// ICONS CODE START (Lucide "eye" and "eye-off" for the password button)
// ========================================
const EYE_ICON = "<svg class=\"ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" /></svg>";
const EYE_OFF_ICON = "<svg class=\"ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49\" /> <path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\" /> <path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\" /> <path d=\"m2 2 20 20\" /></svg>";
// ========================================
// ICONS CODE END
// ========================================


// ========================================
// 3. SCREEN HELPERS CODE START
// ========================================
const $ = function (selector) { return document.querySelector(selector); };

function showMessage(text, type) {
  const box = $("#formMessage");
  box.textContent = text;
  box.className = "message " + type;   // "error" or "success"
}
function hideMessage() {
  $("#formMessage").className = "message hidden";
}
// name: "login", "signup" or "forgot"
function showForm(name) {
  hideMessage();
  $("#loginForm").classList.toggle("hidden", name !== "login");
  $("#signupForm").classList.toggle("hidden", name !== "signup");
  $("#forgotForm").classList.toggle("hidden", name !== "forgot");
  $("#tabLogin").classList.toggle("active", name === "login");
  $("#tabSignup").classList.toggle("active", name === "signup");
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function goToApp() {
  window.location.href = "../index.html";
}
// Builds the interest chips inside the signup form.
function buildInterestChips() {
  $("#interestBox").innerHTML = CATEGORIES.map(function (c) {
    return '<label><input type="checkbox" name="interest" value="' + c.id + '"><span>' + c.name + "</span></label>";
  }).join("");
}
// ========================================
// 3. SCREEN HELPERS CODE END
// ========================================


// ========================================
// 4. FORM HANDLERS CODE START
// ========================================

// ----- LOGIN -----
function handleLogin(event) {
  event.preventDefault();
  const email = $("#loginEmail").value.trim().toLowerCase();
  const password = $("#loginPassword").value;
  if (!isValidEmail(email)) { showMessage("Please enter a valid email.", "error"); return; }
  if (!password) { showMessage("Please enter your password.", "error"); return; }
  const result = AuthService.login(email, password, $("#rememberMe").checked);
  if (!result.ok) { showMessage(result.message, "error"); return; }
  goToApp();
}

// ----- SIGNUP -----
function handleSignup(event) {
  event.preventDefault();
  const name = $("#signupName").value.trim();
  const email = $("#signupEmail").value.trim().toLowerCase();
  const password = $("#signupPassword").value;
  const confirm = $("#signupConfirm").value;
  const interests = Array.from(document.querySelectorAll('input[name="interest"]:checked')).map(function (i) { return i.value; });

  if (name.length < 2) { showMessage("Please enter your name (at least 2 letters).", "error"); return; }
  if (!isValidEmail(email)) { showMessage("Please enter a valid email.", "error"); return; }
  if (password.length < 6) { showMessage("Password must be at least 6 characters.", "error"); return; }
  if (password !== confirm) { showMessage("Passwords do not match.", "error"); return; }
  if (interests.length < 2) { showMessage("Please select at least 2 news interests.", "error"); return; }

  const result = AuthService.signup(name, email, password, interests);
  if (!result.ok) { showMessage(result.message, "error"); return; }
  AuthService.startSession(email, true);
  showMessage("Account created! Opening NewsBee...", "success");
  setTimeout(goToApp, 700);
}

// ----- FORGOT PASSWORD (demo only) -----
function handleForgot(event) {
  event.preventDefault();
  const email = $("#forgotEmail").value.trim().toLowerCase();
  const newPassword = $("#forgotPassword").value;
  if (!isValidEmail(email)) { showMessage("Please enter a valid email.", "error"); return; }
  if (newPassword.length < 6) { showMessage("New password must be at least 6 characters.", "error"); return; }
  const result = AuthService.resetPasswordDemo(email, newPassword);
  if (!result.ok) { showMessage(result.message, "error"); return; }
  showForm("login");
  showMessage("Password updated (demo). You can login now.", "success");
}

// ----- SHOW / HIDE PASSWORD -----
function handleEyeClick(event) {
  const button = event.target.closest(".eye");
  if (!button) return;
  const input = document.getElementById(button.dataset.target);
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  // swap the icon: eye (hidden) <-> eye-off (visible)
  button.innerHTML = show ? EYE_OFF_ICON : EYE_ICON;
}
// ========================================
// 4. FORM HANDLERS CODE END
// ========================================


// ========================================
// 5. START CODE START
// ========================================
function startLoginPage() {
  // Use the same dark/light theme the user chose in the app
  document.documentElement.setAttribute("data-theme", localStorage.getItem(KEYS.theme) || "light");

  // Already logged in? go straight to the app
  if (AuthService.isLoggedIn()) { goToApp(); return; }

  buildInterestChips();
  $("#loginForm").addEventListener("submit", handleLogin);
  $("#signupForm").addEventListener("submit", handleSignup);
  $("#forgotForm").addEventListener("submit", handleForgot);
  document.addEventListener("click", handleEyeClick);
  $("#tabLogin").addEventListener("click", function () { showForm("login"); });
  $("#tabSignup").addEventListener("click", function () { showForm("signup"); });
  $("#goForgot").addEventListener("click", function (e) { e.preventDefault(); showForm("forgot"); });
  $("#backToLogin").addEventListener("click", function (e) { e.preventDefault(); showForm("login"); });
  // Hide the logo picture if logo.png is missing
  $("#authLogo").addEventListener("error", function () { this.style.display = "none"; });
}
startLoginPage();
// ========================================
// 5. START CODE END
// ========================================