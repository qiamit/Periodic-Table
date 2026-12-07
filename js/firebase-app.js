/* QI Periodic Table — Firebase Web SDK (App, Analytics, Auth) Integration
 * Project: periodic-table-a1b2c3
 * Uses official Firebase Modular Web SDK v11 via Google gstatic CDN (zero build step).
 * Gracefully degrades if loaded offline or via file://.
 */
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAnalytics, isSupported as isAnalyticsSupported, logEvent } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-analytics.js";
import {
  getAuth,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
  signInAnonymously,
  signOut
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyD32HALI3DncCDs5BVLd-ee4s2BlqJbibU",
  authDomain: "periodic-table-a1b2c3.firebaseapp.com",
  projectId: "periodic-table-a1b2c3",
  storageBucket: "periodic-table-a1b2c3.firebasestorage.app",
  messagingSenderId: "867739907285",
  appId: "1:867739907285:web:1a11824dadaa129c87de5c",
  measurementId: "G-P1M4CRSXTP"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
let analytics = null;

isAnalyticsSupported().then((supported) => {
  if (supported) {
    try {
      analytics = getAnalytics(app);
    } catch (_) {
      analytics = null;
    }
  }
}).catch(() => {});

function trackEvent(name, params = {}) {
  if (!analytics) return;
  try {
    logEvent(analytics, name, params);
  } catch (_) {}
}

// Friendly error messages for Firebase Auth
function formatAuthError(err) {
  const code = err && err.code ? err.code : "";
  const map = {
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/user-disabled": "This account has been disabled.",
    "auth/user-not-found": "No account found with this email. Try creating an account.",
    "auth/wrong-password": "Incorrect password. Please try again or reset your password.",
    "auth/invalid-credential": "Invalid email or password. Please check and try again.",
    "auth/email-already-in-use": "An account with this email already exists. Try signing in instead.",
    "auth/weak-password": "Password must be at least 6 characters long.",
    "auth/popup-closed-by-user": "Sign-in popup was closed before completing.",
    "auth/cancelled-popup-request": "Sign-in request was cancelled.",
    "auth/operation-not-allowed": "This sign-in provider is not enabled yet in Firebase Console (Authentication → Sign-in method).",
    "auth/unauthorized-domain": "This domain is not in Firebase Authorized Domains (Authentication → Settings → Authorized domains).",
    "auth/network-request-failed": "Network error — check your internet connection."
  };
  return map[code] || (err && err.message) || "Authentication failed. Please try again.";
}

// ==================== AUTH UI CONTROLLER ====================
let authMode = "signin"; // 'signin' | 'signup'
let currentUser = null;

function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showAuthFeedback(msg, isSuccess = false) {
  const box = document.getElementById("authFeedback");
  if (!box) return;
  if (!msg) {
    box.classList.add("hidden");
    box.textContent = "";
    return;
  }
  box.textContent = msg;
  box.classList.remove("hidden");
  box.classList.toggle("success", isSuccess);
}

function setAuthLoading(loading) {
  document.querySelectorAll("#authModalBackdrop button").forEach(b => {
    if (b.id !== "btnCloseAuthModal") b.disabled = loading;
  });
}

function openAuthModal(mode = "signin") {
  authMode = mode;
  showAuthFeedback("");
  syncAuthModalMode();
  const bd = document.getElementById("authModalBackdrop");
  if (bd) {
    bd.classList.remove("hidden");
    document.body.classList.add("modal-open");
  }
}

function closeAuthModal() {
  const bd = document.getElementById("authModalBackdrop");
  if (bd) {
    bd.classList.add("hidden");
    document.body.classList.remove("modal-open");
  }
}

function syncAuthModalMode() {
  const isSignup = authMode === "signup";
  const nameGroup = document.getElementById("authNameGroup");
  const submitBtn = document.getElementById("btnAuthEmailSubmit");
  const forgotBtn = document.getElementById("btnForgotPassword");

  if (nameGroup) nameGroup.classList.toggle("hidden", !isSignup);
  if (submitBtn) submitBtn.textContent = isSignup ? "Create Account" : "Sign In";
  if (forgotBtn) forgotBtn.classList.toggle("hidden", isSignup);

  document.querySelectorAll(".auth-mode-tab").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.authMode === authMode);
  });
}

function renderAccountHeader(user) {
  currentUser = user;
  const signInBtn = document.getElementById("btnHeaderSignIn");
  const userWrap = document.getElementById("userMenuWrap");
  if (!signInBtn || !userWrap) return;

  if (!user) {
    signInBtn.classList.remove("hidden");
    userWrap.classList.add("hidden");
    return;
  }

  signInBtn.classList.add("hidden");
  userWrap.classList.remove("hidden");

  const displayName = user.displayName || (user.isAnonymous ? "Guest Scientist" : (user.email ? user.email.split("@")[0] : "Account"));
  const initial = (displayName[0] || "U").toUpperCase();

  const avatarEl = document.getElementById("userAvatarBox");
  const nameEl = document.getElementById("userDisplayName");
  const menuName = document.getElementById("userMenuName");
  const menuEmail = document.getElementById("userMenuEmail");

  if (avatarEl) {
    if (user.photoURL) {
      avatarEl.innerHTML = `<img src="${esc(user.photoURL)}" alt="${esc(displayName)}" referrerpolicy="no-referrer" />`;
    } else {
      avatarEl.textContent = initial;
    }
  }
  if (nameEl) nameEl.textContent = displayName;
  if (menuName) menuName.textContent = displayName;
  if (menuEmail) menuEmail.textContent = user.isAnonymous ? "Guest Session (Firebase Auth)" : (user.email || user.uid);

  renderSavedExperimentsList();
}

function getStorageKey() {
  const uid = currentUser ? currentUser.uid : "local";
  return `qi_pt_saved_labs_${uid}`;
}

function getSavedLabs() {
  try {
    return JSON.parse(localStorage.getItem(getStorageKey()) || "[]");
  } catch (_) {
    return [];
  }
}

function saveCurrentLabExperiment() {
  const PT = window.PTApp;
  if (!PT || typeof PT.getLabSnapshot !== "function") return;
  const snap = PT.getLabSnapshot();
  if (!snap || !snap.items || snap.items.length === 0) return;

  const list = getSavedLabs();
  const label = snap.items.map(i => i.id).join(" + ") + ` @ ${snap.tempK} K`;
  const entry = {
    id: Date.now().toString(36),
    label,
    snap,
    savedAt: new Date().toLocaleTimeString()
  };
  list.unshift(entry);
  localStorage.setItem(getStorageKey(), JSON.stringify(list.slice(0, 10)));
  renderSavedExperimentsList();
  trackEvent("save_lab_experiment", { label });
}

function renderSavedExperimentsList() {
  const box = document.getElementById("savedLabsList");
  if (!box) return;
  const list = getSavedLabs();
  if (list.length === 0) {
    box.innerHTML = `<div class="dd-empty-saved">No saved lab experiments yet</div>`;
    return;
  }
  box.innerHTML = list.map(item => `
    <div class="saved-lab-row">
      <button type="button" class="saved-lab-load" data-load-saved="${esc(item.id)}">🧪 ${esc(item.label)}</button>
      <button type="button" class="saved-lab-del" data-del-saved="${esc(item.id)}" title="Delete">×</button>
    </div>
  `).join("");
}

function bindAuthUI() {
  const signInBtn = document.getElementById("btnHeaderSignIn");
  const closeBtn = document.getElementById("btnCloseAuthModal");
  const backdrop = document.getElementById("authModalBackdrop");
  const form = document.getElementById("authEmailForm");
  const googleBtn = document.getElementById("btnGoogleSignIn");
  const guestBtn = document.getElementById("btnGuestSignIn");
  const forgotBtn = document.getElementById("btnForgotPassword");
  const userBtn = document.getElementById("userMenuBtn");
  const userMenu = document.getElementById("userMenuDropdown");
  const signOutBtn = document.getElementById("btnSignOut");
  const saveLabBtn = document.getElementById("btnSaveCurrentLab");
  const savedList = document.getElementById("savedLabsList");

  if (signInBtn) signInBtn.addEventListener("click", () => openAuthModal("signin"));
  if (closeBtn) closeBtn.addEventListener("click", closeAuthModal);
  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      if (e.target.id === "authModalBackdrop") closeAuthModal();
    });
  }

  document.querySelectorAll(".auth-mode-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      authMode = tab.dataset.authMode;
      showAuthFeedback("");
      syncAuthModalMode();
    });
  });

  if (googleBtn) {
    googleBtn.addEventListener("click", async () => {
      showAuthFeedback("");
      setAuthLoading(true);
      try {
        await signInWithPopup(auth, googleProvider);
        trackEvent("login", { method: "Google" });
        closeAuthModal();
      } catch (err) {
        showAuthFeedback(formatAuthError(err), false);
      } finally {
        setAuthLoading(false);
      }
    });
  }

  if (guestBtn) {
    guestBtn.addEventListener("click", async () => {
      showAuthFeedback("");
      setAuthLoading(true);
      try {
        await signInAnonymously(auth);
        trackEvent("login", { method: "Anonymous" });
        closeAuthModal();
      } catch (err) {
        showAuthFeedback(formatAuthError(err), false);
      } finally {
        setAuthLoading(false);
      }
    });
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      showAuthFeedback("");
      const email = (document.getElementById("authEmailInput").value || "").trim();
      const password = document.getElementById("authPasswordInput").value || "";
      const name = (document.getElementById("authNameInput").value || "").trim();

      if (!email || !password) {
        showAuthFeedback("Please fill in both email and password.");
        return;
      }

      setAuthLoading(true);
      try {
        if (authMode === "signup") {
          const cred = await createUserWithEmailAndPassword(auth, email, password);
          if (name) {
            await updateProfile(cred.user, { displayName: name });
            renderAccountHeader(cred.user);
          }
          trackEvent("sign_up", { method: "Email" });
        } else {
          await signInWithEmailAndPassword(auth, email, password);
          trackEvent("login", { method: "Email" });
        }
        form.reset();
        closeAuthModal();
      } catch (err) {
        showAuthFeedback(formatAuthError(err), false);
      } finally {
        setAuthLoading(false);
      }
    });
  }

  if (forgotBtn) {
    forgotBtn.addEventListener("click", async () => {
      const email = (document.getElementById("authEmailInput").value || "").trim();
      if (!email) {
        showAuthFeedback("Enter your email above first, then click Forgot Password.");
        return;
      }
      setAuthLoading(true);
      try {
        await sendPasswordResetEmail(auth, email);
        showAuthFeedback("Password reset link sent! Check your inbox.", true);
      } catch (err) {
        showAuthFeedback(formatAuthError(err), false);
      } finally {
        setAuthLoading(false);
      }
    });
  }

  if (userBtn && userMenu) {
    userBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = userMenu.classList.contains("hidden");
      userMenu.classList.toggle("hidden", !open);
      userBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) renderSavedExperimentsList();
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#userMenuWrap")) {
        userMenu.classList.add("hidden");
        userBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (signOutBtn) {
    signOutBtn.addEventListener("click", async () => {
      await signOut(auth);
      if (userMenu) userMenu.classList.add("hidden");
    });
  }

  if (saveLabBtn) {
    saveLabBtn.addEventListener("click", () => {
      saveCurrentLabExperiment();
    });
  }

  if (savedList) {
    savedList.addEventListener("click", (e) => {
      const loadBtn = e.target.closest("[data-load-saved]");
      const delBtn = e.target.closest("[data-del-saved]");
      if (loadBtn) {
        const list = getSavedLabs();
        const found = list.find(x => x.id === loadBtn.dataset.loadSaved);
        if (found && window.PTApp && typeof window.PTApp.loadLabSnapshot === "function") {
          window.PTApp.loadLabSnapshot(found.snap);
          if (userMenu) userMenu.classList.add("hidden");
        }
      } else if (delBtn) {
        const list = getSavedLabs().filter(x => x.id !== delBtn.dataset.delSaved);
        localStorage.setItem(getStorageKey(), JSON.stringify(list));
        renderSavedExperimentsList();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAuthModal();
      if (userMenu) userMenu.classList.add("hidden");
    }
  });
}

// Observe auth state
onAuthStateChanged(auth, (user) => {
  renderAccountHeader(user);
});

// Expose helpers on PTApp
window.PTApp = window.PTApp || {};
window.PTApp.firebase = { app, auth, trackEvent, openAuthModal };

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bindAuthUI);
} else {
  bindAuthUI();
}
