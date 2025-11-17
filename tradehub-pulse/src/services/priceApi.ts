export type SupportedCoinId = 'bitcoin' | 'ethereum' | 'solana' | 'ripple';

export async function getUsdPrice(coinId: SupportedCoinId): Promise<number | null> {
  try {
    const url = new URL('https://api.coingecko.com/api/v3/simple/price');
    url.searchParams.set('ids', coinId);
    url.searchParams.set('vs_currencies', 'usd');
    const res = await fetch(url.toString(), { headers: { Accept: 'application/json' } });
    if (!res.ok) return null;
    const data = await res.json();
    const price = data?.[coinId]?.usd;
    return typeof price === 'number' ? price : null;
  } catch {
    return null;
  }
}

export function toCoinGeckoId(coinName?: string | null): SupportedCoinId | null {
  if (!coinName) return null;
  const key = coinName.toLowerCase();
  if (key.includes('bitcoin') || key === 'btc') return 'bitcoin';
  if (key.includes('ethereum') || key === 'eth') return 'ethereum';
  if (key.includes('solana') || key === 'sol') return 'solana';
  if (key.includes('xrp') || key.includes('ripple')) return 'ripple';
  return null;
}


