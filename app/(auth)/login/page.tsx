import type { Metadata } from "next";
import Link from "next/link";
import { AuthPanel } from "@/features/auth/auth-panel";
import { LoginForm } from "@/features/auth/login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <AuthPanel
      title="Welcome back"
      intro="Sign in to continue."
      footer={
        <>
          New here?{" "}
          <Link href="/register" className="text-blush hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthPanel>
  );
}
