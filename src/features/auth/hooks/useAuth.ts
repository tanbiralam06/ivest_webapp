"use client"

import { useRouter } from "next/navigation"
import { useAuthStore } from "../store"
import { login as apiLogin, logoutApi } from "../api"
import { isTrusteeRole } from "@/types"

export function useAuth() {
  const { user, setUser, setTokens, logout: storeLogout } = useAuthStore()
  const router = useRouter()

  async function login(email: string, password: string) {
    const { accessToken, refreshToken, user: loggedInUser } = await apiLogin(email, password)
    setTokens(accessToken, refreshToken)
    setUser(loggedInUser)
    if (isTrusteeRole(loggedInUser.role)) {
      router.push("/home")
    } else {
      router.push("/feed")
    }
  }

  async function logout() {
    await logoutApi()
    storeLogout()
    router.push("/login")
  }

  return { user, login, logout, isAuthenticated: !!user }
}
