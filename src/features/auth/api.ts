import { DUMMY_CREDENTIALS, DUMMY_USERS } from "@/lib/dummy-data"
import { sleep } from "@/lib/utils"
import { User } from "@/types"

export async function login(email: string, password: string): Promise<User> {
  await sleep(600)
  const expectedPassword = DUMMY_CREDENTIALS[email.toLowerCase()]
  if (!expectedPassword || expectedPassword !== password) {
    throw new Error("Invalid email or password")
  }
  const user = DUMMY_USERS.find((u) => u.email === email.toLowerCase())
  if (!user) throw new Error("User not found")
  if (!user.isActive) throw new Error("Your account has been deactivated. Contact the Chairman.")
  return user
}
