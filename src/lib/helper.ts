import { useState } from "react";

export const randomHex = (len = 8) =>
  Array.from({ length: len }, () =>
    Math.floor(Math.random() * 16).toString(16)
  ).join("");

export const short = (addr: string) =>
  addr ? addr.slice(0, 6) + "…" + addr.slice(-4) : "";

export const fiat = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    n
  );

export const TOKENS: any = {
  Ethereum: [
    { symbol: "USDC", decimals: 6 },
    { symbol: "USDT", decimals: 6 },
    { symbol: "DAI", decimals: 18 },
  ],
  Polygon: [
    { symbol: "USDC", decimals: 6 },
    { symbol: "USDT", decimals: 6 },
    { symbol: "DAI", decimals: 18 },
  ],
  Solana: [
    { symbol: "USDC", decimals: 6 },
    { symbol: "USDT", decimals: 6 },
  ],
};

export const NETWORKS = Object.keys(TOKENS);

export const MOCK_PRICES: any = { USDC: 1, USDT: 1, DAI: 1 };

export const mockBalance = () => 20 + Math.random() * 80; // $20 - $100 equivalent

export function useFakeDelay(ms = 1200) {
  const [loading, setLoading] = useState(false);
  const run: any = async (fn: any) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, ms));
    const res = await fn?.();
    setLoading(false);
    return res;
  };
  return [loading, run];
}
