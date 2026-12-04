import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import SettingsCard from "./settings-card";
import TimeInput from "./time-input";
import { NotificationType, Settings } from "../../../types/settings";

interface LongBreakCardProps {
  settingsDraft: Settings;
  onSwitchChange: (field: string, checked: boolean) => void;
  onDateChange: (fieldName: string, newVal: Date) => void;
  onLongBreakEveryChange: (value: string) => void;
}

export default function LongBreakCard({
  settingsDraft,
  onSwitchChange,
  onDateChange,
  onLongBreakEveryChange,
}: LongBreakCardProps) {
  const disabled =
    !settingsDraft.breaksEnabled ||
    settingsDraft.notificationType !== NotificationType.Popup;

  return (
    <SettingsCard
      title="Long Breaks"
      helperText="Make every few breaks a longer one."
      toggle={{
        checked: settingsDraft.longBreakEnabled && !disabled,
        onCheckedChange: (checked) =>
          onSwitchChange("longBreakEnabled", checked),
        disabled,
      }}
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-sm font-medium">Length</Label>
          <TimeInput
            precision="seconds"
            value={settingsDraft.longBreakLengthSeconds}
            onChange={(seconds) => {
              const date = new Date();
              date.setHours(Math.floor(seconds / 3600));
              date.setMinutes(Math.floor((seconds % 3600) / 60));
              date.setSeconds(seconds % 60);
              onDateChange("longBreakLength", date);
            }}
            disabled={!settingsDraft.longBreakEnabled || disabled}
          />
        </div>
        <div className="space-y-2">
          <Label className="text-sm font-medium">Every</Label>
          <Select
            value={settingsDraft.longBreakEvery.toString()}
            onValueChange={onLongBreakEveryChange}
            disabled={!settingsDraft.longBreakEnabled || disabled}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2">2nd break</SelectItem>
              <SelectItem value="3">3rd break</SelectItem>
              <SelectItem value="4">4th break</SelectItem>
              <SelectItem value="5">5th break</SelectItem>
              <SelectItem value="6">6th break</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </SettingsCard>
  );
}
