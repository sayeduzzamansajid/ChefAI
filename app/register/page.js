import Link from "next/link";
import RegisterForm from "@/components/RegisterForm";

export const metadata = {
  title: "Register",
};

export default function RegisterPage() {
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
            Create an Account
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Join ChefAI to save your favourite recipes &amp; cookbook
          </p>
        </div>

        <RegisterForm />

        <p className="text-center text-sm text-stone-500 mt-6">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-emerald-600 font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
