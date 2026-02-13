// 🔐 AUTH TOKEN
export const setToken = (token) =>
  localStorage.setItem("authToken", token);

export const getToken = () =>
  localStorage.getItem("authToken");

export const removeToken = () =>
  localStorage.removeItem("authToken");


// 🔄 REFRESH TOKEN (important for later)
export const setRefreshToken = (token) =>
  localStorage.setItem("refreshToken", token);

export const getRefreshToken = () =>
  localStorage.getItem("refreshToken");

export const removeRefreshToken = () =>
  localStorage.removeItem("refreshToken");


// 👤 CURRENT USER
export const setCurrentUser = (user) =>
  localStorage.setItem("currentUser", JSON.stringify(user));

export const getCurrentUser = () => {
  const user = localStorage.getItem("currentUser");
  return user ? JSON.parse(user) : null; // ✅ prevents crash
};

export const removeCurrentUser = () =>
  localStorage.removeItem("currentUser");


// 🧹 CLEAR AUTH (very useful)
export const clearAuth = () => {
  removeToken();
  removeRefreshToken();
  removeCurrentUser();
};
