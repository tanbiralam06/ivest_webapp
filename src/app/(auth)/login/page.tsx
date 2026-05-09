import { LoginForm } from "@/features/auth/components/LoginForm"

export const metadata = { title: "Sign In — IVEST" }

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-secondary flex items-center justify-center p-4">
      <LoginForm />
    </main>
  )
}
