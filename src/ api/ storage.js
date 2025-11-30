// --- USER AUTH STORAGE ---
export function getUser() {
  return JSON.parse(localStorage.getItem("user")) || null;
}

export function saveUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
}

export function logoutUser() {
  localStorage.removeItem("user");
}

// --- TRANSACTION STORAGE ---
export function getTransactions() {
  return JSON.parse(localStorage.getItem("transactions")) || [];
}

export function saveTransactions(list) {
  localStorage.setItem("transactions", JSON.stringify(list));
}
