// Utility functions for authentication

export function setUserCookie(user) {
  if (typeof window !== "undefined") {
    localStorage.setItem("user", JSON.stringify(user))
  }
}

export function getUserFromStorage() {
  if (typeof window !== "undefined") {
    try {
      const user = localStorage.getItem("user")
      return user ? JSON.parse(user) : null
    } catch {
      return null
    }
  }
  return null
}

export function clearUserStorage() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("user")
  }
}

export function isAuthenticated() {
  return getUserFromStorage() !== null
}

export function requireAuth(user) {
  if (!user) {
    throw new Error("Authentication required")
  }
  return user
}
