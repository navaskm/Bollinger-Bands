import React, { useEffect, useState, useRef } from "react";
import { init, dispose, Chart } from "klinecharts";
import { OHLCV, ChartComponentProps } from "../lib/types";


const ChartComponent: React.FC<ChartComponentProps> = ({ settings }) => {
  
  const chartContainerRef = useRef<HTMLDivElement | null>(null);
  const chart = useRef<Chart | null>(null);


  const [data, setData] = useState<OHLCV[]>([]);


  useEffect(() => {
    if (chartContainerRef.current && !chart.current) {
      chart.current = init(chartContainerRef.current);
    }

    if (chart.current && data?.length > 0) {
      chart.current.applyNewData(data);
    }

    return () => {
      if (chartContainerRef.current) dispose(chartContainerRef.current);
      chart.current = null;
    };
  }, [data]);


  useEffect(() => {
  const generateMockData = (): OHLCV[] => {
    const mockData: OHLCV[] = [];
    let lastClose = 150;

    for (let i = 0; i < settings.length; i++) {
      const open = lastClose;
      const close = open + (Math.random() - 0.5) * 20;
      const high = Math.max(open, close) + Math.random() * 5;
      const low = Math.min(open, close) - Math.random() * 5;
      const volume = Math.random() * 1000;

      mockData.push({
        timestamp: Date.now() - (settings.length - i) * 60 * 60 * 1000,
        open,
        high,
        low,
        close,
        volume,
      });

      lastClose = close;
    }

    return mockData;
  };
  setData(generateMockData());

   },[settings.length]);

  return (
    <div
      ref={chartContainerRef}
      className="w-full h-[500px] rounded-xl shadow-lg bg-gray-900"
    />
  );
};

export default ChartComponent;