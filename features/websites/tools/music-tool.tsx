"use client";

import { Pause, Play, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { usePlatform } from "@/components/layout/platform-provider";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { FileButton } from "@/components/ui/file-button";
import { Notice } from "@/components/ui/notice";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { useAudioPreview } from "@/hooks/use-audio-preview";
import { ApiError } from "@/lib/api/error";
import { cn } from "@/lib/cn";
import { acceptedTypes, uploadHint } from "@/lib/upload-types";
import { websiteService } from "@/services/website-service";
import type { MusicTrack } from "@/types/website";
import { useEditor } from "../editor-context";
import { Pane } from "../pane";

export function MusicTool() {
  const { website, change } = useEditor();
  const [tracks, setTracks] = useState<MusicTrack[] | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const platform = usePlatform();
  const { playing: previewing, toggle } = useAudioPreview(
    useCallback(() => setProblem("That song couldn't be played."), []),
  );
  const chosenId = website.music?.track.id ?? null;

  const load = useCallback(
    () =>
      websiteService.listMusic().then(setTracks, (error: unknown) => {
        setTracks([]);
        setProblem(error instanceof ApiError ? error.message : "The songs didn't load. Reload the page.");
      }),
    [],
  );

  useEffect(() => void load(), [load]);

  async function upload([file]: File[]) {
    setUploading(true);
    setProblem(null);
    try {
      const track = await websiteService.uploadMusic(
        file,
        file.name.replace(/\.[^.]+$/, "").slice(0, 200) || "My song",
      );
      await load();
      await change(
        () => websiteService.chooseMusic(website.id, { music_id: track.id }),
        `${track.title} is now the music.`,
      );
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
      setProblem(error.fields.file ?? error.message);
    } finally {
      setUploading(false);
    }
  }

  const options = [{ id: null, title: "No music", artist: null }, ...(tracks ?? [])];

  return (
    <Pane title="Music" text="Plays in the background once the surprise is opened.">
      {problem && <Notice tone="error">{problem}</Notice>}
      {tracks === null ? (
        <Skeleton className="h-56" />
      ) : (
        <fieldset>
          <legend className="sr-only">Song</legend>
          <ul className="space-y-2">
            {options.map((option) => (
              <li
                key={option.id}
                className={cn(
                  "flex items-center gap-2 rounded-xl border pr-2 transition-colors",
                  option.id === chosenId ? "border-blush bg-blush/10" : "border-line bg-night",
                )}
              >
                <label className="flex min-h-14 min-w-0 flex-1 cursor-pointer items-center gap-3 pl-4">
                  <input
                    type="radio"
                    name="music"
                    checked={option.id === chosenId}
                    onChange={() =>
                      change(
                        () => websiteService.chooseMusic(website.id, { music_id: option.id }),
                        option.id === null ? "Music removed." : `${option.title} is now the music.`,
                        (current) => ({
                          ...current,
                          music:
                            "url" in option
                              ? { track: option, autoplay_enabled: current.music?.autoplay_enabled ?? true }
                              : null,
                        }),
                      )
                    }
                    className="size-5 shrink-0 accent-blush"
                  />
                  <span className="min-w-0 py-2 text-sm wrap-anywhere">{option.title}</span>
                </label>
                {"url" in option && (
                  <button
                    type="button"
                    aria-label={`${previewing === option.id ? "Stop" : "Listen to"} ${option.title}`}
                    onClick={() => toggle(option.id, option.url)}
                    className="grid size-11 place-items-center rounded-lg text-muted hover:text-white"
                  >
                    {previewing === option.id ? (
                      <Pause aria-hidden className="size-4" />
                    ) : (
                      <Play aria-hidden className="size-4" />
                    )}
                  </button>
                )}
                {"url" in option && !option.is_preset && (
                  <ConfirmButton
                    label={`Delete ${option.title}`}
                    title={`Delete "${option.title}"?`}
                    text="Every website of yours that uses this song goes quiet. This can't be undone."
                    confirm="Delete song"
                    onConfirm={async () => {
                      await change(() => websiteService.removeMusic(option.id), "Song deleted.");
                      await load();
                    }}
                    className="grid size-11 place-items-center rounded-lg text-muted hover:text-white"
                  >
                    <Trash2 aria-hidden className="size-4" />
                  </ConfirmButton>
                )}
              </li>
            ))}
          </ul>
        </fieldset>
      )}

      <div className="space-y-3">
        <FileButton accept={acceptedTypes(platform, "audio")} pending={uploading} onFiles={upload}>
          {uploading ? "Uploading" : "Upload a song"}
        </FileButton>
        <p className="max-w-[60ch] text-sm text-muted">
          {uploadHint(platform, "audio")}. Only use music you have the right to share.
        </p>
      </div>

      {website.music && (
        <div className="border-t border-line pt-5">
          <Switch
            label="Start playing when the surprise is opened"
            checked={website.music.autoplay_enabled}
            onChange={(autoplay_enabled) =>
              change(
                () => websiteService.chooseMusic(website.id, { music_id: chosenId, autoplay_enabled }),
                "Saved.",
                (current) => ({ ...current, music: current.music && { ...current.music, autoplay_enabled } }),
              )
            }
          />
          <p className="mt-1 text-sm text-muted">Visitors can always turn it off first.</p>
        </div>
      )}
    </Pane>
  );
}
