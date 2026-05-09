"use client"

import { useRouter } from "next/navigation"
import { useAuthStore } from "../store"
import { login as apiLogin } from "../api"
import { isTrusteeRole } from "@/types"

export function useAuth() {
  const { user, setUser, logout: storeLogout } = useAuthStore()
  const router = useRouter()

  async function login(email: string, password: string) {
    const loggedInUser = await apiLogin(email, password)
    setUser(loggedInUser)
    if (isTrusteeRole(loggedInUser.role)) {
      router.push("/home")
    } else {
      router.push("/feed")
    }
  }

  function logout() {
    storeLogout()
    router.push("/login")
  }

  return { user, login, logout, isAuthenticated: !!user }
}
