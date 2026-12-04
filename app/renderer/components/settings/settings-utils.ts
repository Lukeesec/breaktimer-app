import { Settings } from "../../../types/settings";

export function mergeSettingsDraft(
  current: Settings,
  saved: Settings,
  draft: Settings,
): Settings {
  const changed = (Object.keys(draft) as (keyof Settings)[]).filter(
    (key) => JSON.stringify(draft[key]) !== JSON.stringify(saved[key]),
  );
  return {
    ...current,
    ...Object.fromEntries(changed.map((key) => [key, draft[key]])),
  };
}
