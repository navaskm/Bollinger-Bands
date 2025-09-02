import { Props } from "@/lib/types";

export default function BollingerSettings({ settings, setSettings }: Props) {
  return (
    <div className="p-4 bg-black rounded-lg shadow-lg max-w-md">
      <h2 className="text-xl font-semibold mb-2">Bollinger Bands Settings</h2>

      {/* Inputs */}
      <div className="space-y-2">
        <label className="block">
          Length:
          <input
            type="number"
            value={settings.length}
            onChange={(e) =>
              setSettings((prev) => ({ ...prev, length: Number(e.target.value) }))
            }
            className="border rounded p-1 ml-2"
          />
        </label>

        <label className="block">
          StdDev Multiplier:
          <input
            type="number"
            value={settings.stdDev}
            onChange={(e) =>
              setSettings((prev) => ({ ...prev, stdDev: Number(e.target.value) }))
            }
            className="border rounded p-1 ml-2"
          />
        </label>

        <label className="block">
          Offset:
          <input
            type="number"
            value={settings.offset}
            onChange={(e) =>
              setSettings((prev) => ({ ...prev, offset: Number(e.target.value) }))
            }
            className="border rounded p-1 ml-2"
          />
        </label>
      </div>

    </div>
  );
};