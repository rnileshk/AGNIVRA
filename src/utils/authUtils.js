export const getToken = () => {
  return localStorage.getItem("token");
};

export const setToken = (token) => {
  localStorage.setItem("token", token);
};

export const removeToken = () => {
  localStorage.removeItem("token");
};

export const getUser = () => {
  try {
    const user = localStorage.getItem("user");

    if (!user || user === "undefined") {
      return null;
    }

    return JSON.parse(user);
  } catch (error) {
    console.error("Invalid user data:", error);

    localStorage.removeItem("user");

    return null;
  }
};

export const setUser = (user) => {
  localStorage.setItem(
    "user",
    JSON.stringify(user)
  );
};

export const removeUser = () => {
  localStorage.removeItem("user");
};

export const logout = () => {
  removeToken();
  removeUser();

  window.location.href = "/login";
};

export const isAuthenticated = () => {
  return !!getToken();
};

export const hasRole = (role) => {
  const user = getUser();

  if (!user) return false;

  return user.role === role;
};

export const isAdmin = () => {
  return hasRole("ADMIN");
};

export const isEmployee = () => {
  return hasRole("EMPLOYEE");
};

export const getDashboardRoute = () => {
  const user = getUser();

  if (!user) {
    return "/login";
  }

  switch (user.role) {
    case "ADMIN":
      return "/admin/dashboard";

    case "EMPLOYEE":
      return "/employee/dashboard";

    default:
      return "/";
  }
};