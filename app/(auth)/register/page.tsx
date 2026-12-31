import type { Metadata } from "next";
import Link from "next/link";
import { AuthPanel } from "@/features/auth/auth-panel";
import { RegisterForm } from "@/features/auth/register-form";

export const metadata: Metadata = { title: "Create an account" };

export default function RegisterPage() {
  return (
    <AuthPanel
      title="Create an account"
      intro="It keeps your birthday websites in one place."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="text-blush hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthPanel>
  );
}
