import { FormEvent, useEffect, useState } from "react";
import PageSection from "../components/PageSection";
import { api } from "../lib/api";
import { AppSettings } from "../types";

const defaultSettings: AppSettings = {
  schoolName: "",
  currentSession: "",
  currentTerm: ""
};

export default function SettingsPage() {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.getSettings().then(setSettings);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    const updated = await api.updateSettings(settings);
    setSettings(updated);
    setSaving(false);
  }

  return (
    <PageSection title="Settings">
      <form className="space-y-3" onSubmit={handleSubmit}>
        <div>
          <label className="mb-1 block text-sm text-slate-600">School Name</label>
          <input
            className="input"
            value={settings.schoolName}
            onChange={(event) => setSettings({ ...settings, schoolName: event.target.value })}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-slate-600">Current Session</label>
          <input
            className="input"
            value={settings.currentSession}
            onChange={(event) => setSettings({ ...settings, currentSession: event.target.value })}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-slate-600">Current Term</label>
          <input
            className="input"
            value={settings.currentTerm}
            onChange={(event) => setSettings({ ...settings, currentTerm: event.target.value })}
          />
        </div>
        <button className="btn" disabled={saving} type="submit">
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </form>
    </PageSection>
  );
}
