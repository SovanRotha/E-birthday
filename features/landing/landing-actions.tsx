import Link from "next/link";
import { buttonStyles } from "@/components/ui/button-styles";
import { getOptionalUser } from "@/lib/auth";

/** Account links in the header. Guests see them immediately; see LandingPage. */
export async function HeaderActions() {
  return (await getOptionalUser()) ? (
    <Link href="/dashboard" className={buttonStyles("secondary")}>
      Dashboard
    </Link>
  ) : (
    <GuestHeaderActions />
  );
}

export function GuestHeaderActions() {
  return (
    <Link href="/login" className={buttonStyles("ghost")}>
      Sign in
    </Link>
  );
}

export async function HeroAction() {
  return (await getOptionalUser()) ? (
    <Link href="/dashboard" className={buttonStyles()}>
      Go to your dashboard
    </Link>
  ) : (
    <GuestHeroAction />
  );
}

export function GuestHeroAction() {
  return (
    <Link href="/register" className={buttonStyles()}>
      Create an account
    </Link>
  );
}
