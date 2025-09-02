// import { OHLCV, BollingerOptions, BandsPoint } from "@/lib/types";

// function sma(values: number[], period: number): (number | null)[] {
//   const out: (number | null)[] = new Array(values.length).fill(null);
//   let sum = 0;
//   for (let i = 0; i < values.length; i++) {
//     sum += values[i];
//     if (i >= period) sum -= values[i - period];
//     if (i >= period - 1) {
//       out[i] = sum / period;
//     }
//   }
//   return out;
// }

// function stddev(values: number[], period: number): (number | null)[] {
//   // Using *population* standard deviation for the last `period` values.
//   const out: (number | null)[] = new Array(values.length).fill(null);
//   let sum = 0;
//   let sumSq = 0;
//   for (let i = 0; i < values.length; i++) {
//     const v = values[i];
//     sum += v;
//     sumSq += v * v;
//     if (i >= period) {
//       const old = values[i - period];
//       sum -= old;
//       sumSq -= old * old;
//     }
//     if (i >= period - 1) {
//       const mean = sum / period;
//       const variance = Math.max(0, sumSq / period - mean * mean);
//       out[i] = Math.sqrt(variance);
//     }
//   }
//   return out;
// }

// export function computeBollingerBands(
//   data: OHLCV[],
//   options: BollingerOptions
// ): BandsPoint[] {
//   const { length, multiplier, offset } = options.inputs;
//   const closes = data.map(d => d.close);
//   const basisArr = sma(closes, length);
//   const devArr = stddev(closes, length);

//   const points: BandsPoint[] = data.map((d, i) => {
//     const basis = basisArr[i];
//     const sd = devArr[i];
//     const upper = basis != null && sd != null ? basis + multiplier * sd : null;
//     const lower = basis != null && sd != null ? basis - multiplier * sd : null;
//     return { timestamp: d.timestamp, basis, upper, lower };
//   });

//   if (offset !== 0) {
//     // shift by N bars forward/backward (positive = forward in time axis)
//     const shift = offset;
//     const shifted: BandsPoint[] = points.map((p, i) => {
//       const j = i + shift;
//       if (j < 0 || j >= points.length) {
//         return { timestamp: p.timestamp, basis: null, upper: null, lower: null };
//       }
//       const q = points[j];
//       return { timestamp: p.timestamp, basis: q.basis, upper: q.upper, lower: q.lower };
//     });
//     return shifted;
//   }

//   return points;
// }