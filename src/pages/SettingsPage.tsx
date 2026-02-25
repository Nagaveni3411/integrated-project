import { useState } from "react";
import type { FormEvent } from "react";
import { usePlatform } from "../state/PlatformContext";

export function SettingsPage() {
  const { state, updatePreferences, resetPlatform } = usePlatform();
  const [locations, setLocations] = useState(state.preferences.preferredLocations.join(", "));

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    updatePreferences({
      preferredLocations: locations
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    });
  };

  return (
    <section className="stack">
      <h1>Settings + Integrations</h1>

      <article className="surface">
        <h2>Preferences</h2>
        <div className="form-grid">
          <input
            value={state.preferences.targetRole}
            onChange={(e) => updatePreferences({ targetRole: e.target.value })}
            placeholder="Target role"
          />
          <input
            type="number"
            min={1}
            max={20}
            value={state.preferences.dailyGoal}
            onChange={(e) => updatePreferences({ dailyGoal: Number(e.target.value) })}
            placeholder="Daily applications goal"
          />
        </div>
        <form className="form-grid" onSubmit={onSubmit}>
          <input value={locations} onChange={(e) => setLocations(e.target.value)} placeholder="Locations, comma separated" />
          <button className="btn" type="submit">
            Save Locations
          </button>
        </form>
      </article>

      <article className="surface">
        <h2>Existing Project Access</h2>
        <ul>
          <li>
            <a href="https://daily-job-feed.vercel.app/" target="_blank" rel="noreferrer">
              daily-job-feed.vercel.app
            </a>
          </li>
          <li>
            <a href="https://kodnest-design-studi01.vercel.app/" target="_blank" rel="noreferrer">
              kodnest-design-studi01.vercel.app
            </a>
          </li>
          <li>
            <a href="https://resume-rud8.vercel.app/" target="_blank" rel="noreferrer">
              resume-rud8.vercel.app
            </a>
          </li>
        </ul>
      </article>

      <article className="surface">
        <h2>Maintenance</h2>
        <button className="btn danger" onClick={resetPlatform}>
          Reset platform state
        </button>
      </article>
    </section>
  );
}
