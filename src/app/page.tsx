"use client";

import { useState } from "react";
import ChartComponent from "@/component/Chart";
import BollingerSettings from "@/component/BollingerSettings";

export default function Page() {

  const [settings, setSettings] = useState({
    length: 50,
    stdDev: 2,
    offset: 0,
  });

  return (
    <main className="p-6 space-y-6 bg-gray-950 text-white min-h-screen">
      <h1 className="text-2xl font-bold">Bollinger Bands - KLineCharts</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-2">
          
          <ChartComponent settings={settings} />
        </div>
        
        <BollingerSettings settings={settings} setSettings={setSettings} />
      </div>
    </main>
  );
};