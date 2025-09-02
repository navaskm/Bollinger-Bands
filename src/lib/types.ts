export type OHLCV = {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

export type ChartComponentProps = {
  settings: {
    length: number;
    stdDev: number;
    offset: number;
  };
};

export type Props = {
  settings: {
    length: number;
    stdDev: number;
    offset: number;
  };
  setSettings: React.Dispatch<React.SetStateAction<{
    length: number;
    stdDev: number;
    offset: number;
  }>>;
};