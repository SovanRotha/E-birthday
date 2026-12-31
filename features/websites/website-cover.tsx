import { RemoteImage } from "@/components/ui/remote-image";
import { withDesign } from "@/features/themes/design";
import { ThemeStage, nameSize } from "@/features/themes/theme-stage";
import type { ThemeConfiguration } from "@/types/theme";
import type { WebsiteSummary } from "@/types/website";

interface WebsiteCoverProps {
  website: WebsiteSummary;
  configuration: ThemeConfiguration;
  className?: string;
}

/** A website at a glance: its theme and decorations, cover photo, main photo and name. */
export function WebsiteCover({ website, configuration, className }: WebsiteCoverProps) {
  const { birthday_person_name: name, profile_image, cover_image } = website;

  return (
    <ThemeStage
      configuration={{ ...withDesign(configuration, website.design), layout: "centered" }}
      className={className}
      backdrop={
        cover_image && (
          <div className="absolute inset-0 -z-10">
            <RemoteImage
              src={cover_image}
              alt=""
              fill
              sizes="(min-width: 1024px) 70rem, 100vw"
              loading="eager"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-t-bg/65" />
          </div>
        )
      }
    >
      <div aria-hidden className="flex flex-col items-center gap-3">
        {profile_image && (
          <div className="relative size-20 overflow-hidden rounded-full border-2 border-t-secondary shadow-panel">
            <RemoteImage
              src={profile_image}
              alt=""
              fill
              sizes="5rem"
              loading="eager"
              className="object-cover"
            />
          </div>
        )}
        <p
          className="font-t-heading leading-tight font-semibold wrap-anywhere"
          style={{ fontSize: nameSize(name, "2.75rem") }}
        >
          {name}
        </p>
      </div>
    </ThemeStage>
  );
}
