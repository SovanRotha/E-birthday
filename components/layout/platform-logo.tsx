import { Logo } from "@/components/ui/logo";
import { getPlatform } from "@/services/platform-service";

/** The logo and name chosen in the admin settings. */
export async function PlatformLogo() {
  const { platform_name, logo } = await getPlatform();
  return <Logo name={platform_name} image={logo} />;
}
