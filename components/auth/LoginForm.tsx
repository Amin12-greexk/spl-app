"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import toast from "react-hot-toast"

export default function LoginForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setHasError(false)

    try {
      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      })

      if (result?.error) {
        setHasError(true)
        toast.error(result.error)
        setTimeout(() => setHasError(false), 400)
      } else {
        toast.success("Login berhasil!")
        router.push("/dashboard")
        router.refresh()
      }
    } catch (error) {
      setHasError(true)
      toast.error("Terjadi kesalahan saat login")
      setTimeout(() => setHasError(false), 400)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div
      className={`w-full max-w-5xl overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm ${hasError ? "motion-safe:animate-shake" : ""}`}
    >
      <div className="grid min-h-[560px] grid-cols-1 lg:grid-cols-2">
        <section className="flex items-center justify-center px-6 py-8 sm:px-10 lg:px-12">
          <div className="w-full max-w-[340px]">
            <p className="mb-3 text-center text-sm font-medium text-green-700 sm:text-left">
              SPL Tunas Esta Indonesia
            </p>

            <h1
              className="mb-3 text-center text-3xl font-semibold tracking-tight text-gray-900 sm:text-left sm:text-4xl"
            >
              Masuk
            </h1>

            <p className="mb-5 text-center text-sm text-gray-600 sm:text-left">
              Gunakan akun Anda untuk mengakses sistem pengajuan lembur.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  aria-label="Email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value })
                    setHasError(false)
                  }}
                  className="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 text-sm text-gray-800 placeholder:text-gray-500 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-600/20"
                  required
                />
              </div>

              <div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    aria-label="Password"
                    value={formData.password}
                    onChange={(e) => {
                      setFormData({ ...formData, password: e.target.value })
                      setHasError(false)
                    }}
                    className="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 pr-11 text-sm text-gray-800 placeholder:text-gray-500 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-600/20"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-500 transition-colors hover:text-gray-700"
                    aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                  >
                    {showPassword ? (
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex h-11 min-w-[170px] items-center justify-center rounded-lg bg-green-700 px-6 text-sm font-semibold text-white transition-all hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isLoading ? "Memproses..." : "Masuk"}
                </button>
              </div>
            </form>
          </div>
        </section>

        <section
          className="relative flex items-center justify-center overflow-hidden bg-green-700 px-6 py-10 text-white sm:px-10"
        >
          <div className="relative z-10 max-w-sm text-center">
            <div className="mx-auto mb-4 h-16 w-16 rounded-xl bg-white p-2">
              <div className="relative h-full w-full">
                <Image
                  src="/logo.png"
                  alt="Logo PT Tunas Esta Indonesia"
                  fill
                  sizes="64px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            <h2
              className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl"
            >
              SPL Tunas Esta
            </h2>

            <p className="mx-auto mb-6 max-w-[300px] text-base leading-7 text-white/95">
              Sistem Pengajuan Lembur PT Tunas Esta Indonesia untuk proses pengajuan, persetujuan, dan monitoring SPL.
            </p>

            <a
              href="/register"
              className="inline-flex h-11 min-w-[180px] items-center justify-center rounded-lg border border-white/90 px-6 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-green-700"
            >
              Daftar akun
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
