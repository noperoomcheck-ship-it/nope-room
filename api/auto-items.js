const SUPABASE_URL = (process.env.SUPABASE_URL || 'https://qlsqsfhqblvaodgehzna.supabase.co').replace(/\/+$/, '');
const SUPABASE_PUBLIC_KEY = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_vvqrcwN8zskRsfHd9irI0w_gDxNdTFZ';

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  try {
    const endpoint = `${SUPABASE_URL}/rest/v1/products?select=*&order=last_accessed_at.desc&limit=12`;
    const resp = await fetch(endpoint, {
      signal: AbortSignal.timeout(3000),
      headers: {
        apikey: SUPABASE_PUBLIC_KEY
      }
    });
    if (!resp.ok) {
      res.status(200).json({ items: [] });
      return;
    }
    const rows = await resp.json();
    const items = (Array.isArray(rows) ? rows : []).map((r) => ({
      id: r.id,
      brand: r.brand,
      name: r.name,
      category: r.category,
      verdict: r.verdict,
      priceTier: r.price_tier || '실시간 판독',
      chips: Array.isArray(r.chips) ? r.chips : [],
      oneLiner: r.one_liner || '',
      specs: r.specs || { dust: 2, deposit: 1, trouble: 2 },
      goodLine: r.good_line || '',
      checkLine: r.check_line || '',
      checks: [r.one_liner, r.check_line].filter(Boolean),
      tones: Array.isArray(r.tones) && r.tones.length ? r.tones : ['white-minimal'],
      altName: r.alt_name || '',
      altSearchKeyword: r.alt_search_keyword || r.name,
      sourceUrl: r.source_url || ''
    }));
    res.status(200).json({ items });
  } catch {
    res.status(200).json({ items: [] });
  }
};
