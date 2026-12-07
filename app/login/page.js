import Link from "next/link";
import LoginForm from "@/components/LoginForm";

export const metadata = {
  title: "Login",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-stone-200 shadow-sm p-8">
        <div className="text-center mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-bold text-2xl text-emerald-600"
          >
            <span className="bg-emerald-600 text-white px-2.5 py-1 rounded-lg text-sm">
              AI
            </span>
            <span>ChefAI</span>
          </Link>
          <h1 className="text-xl font-bold text-stone-900 mt-4">
            Welcome Back
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Sign in to access your saved recipes &amp; cookbook
          </p>
        </div>

        <LoginForm />

        <p className="text-center text-sm text-stone-500 mt-6">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="text-emerald-600 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
