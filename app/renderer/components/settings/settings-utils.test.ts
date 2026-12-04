import { describe, expect, it } from "vitest";
import { defaultSettings, SoundType } from "../../../types/settings";
import { mergeSettingsDraft } from "./settings-utils";

describe("mergeSettingsDraft", () => {
  it("keeps breaks disabled from the tray while the window was open", () => {
    const saved = { ...defaultSettings };
    const current = { ...defaultSettings, breaksEnabled: false };
    const draft = { ...defaultSettings, soundType: SoundType.Blip };

    expect(mergeSettingsDraft(current, saved, draft)).toEqual({
      ...defaultSettings,
      breaksEnabled: false,
      soundType: SoundType.Blip,
    });
  });

  it("saves the user's own changes", () => {
    const saved = { ...defaultSettings };
    const draft = {
      ...defaultSettings,
      breaksEnabled: false,
      breakFrequencySeconds: 20 * 60,
    };

    expect(mergeSettingsDraft(saved, saved, draft)).toEqual(draft);
  });
});
