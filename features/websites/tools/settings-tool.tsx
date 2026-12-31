"use client";

import { Pane } from "../pane";
import { DetailsSettings } from "./details-settings";
import { AddressSettings, DeleteSettings, PublishSettings } from "./publish-settings";

export function SettingsTool() {
  return (
    <Pane title="Settings">
      <PublishSettings />
      <DetailsSettings />
      <AddressSettings />
      <DeleteSettings />
    </Pane>
  );
}
