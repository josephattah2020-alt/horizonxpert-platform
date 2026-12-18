const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json' },
  });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  try {
    const p = await req.json();
    const action = String(p?.action || 'health');

    if (action === 'health') {
      return json({
        ok: true,
        services: {
          gemini: Boolean(Deno.env.get('GEMINI_API_KEY')),
          openai: Boolean(Deno.env.get('OPENAI_API_KEY')),
          resend: Boolean(Deno.env.get('RESEND_API_KEY')),
          cinetpay: Boolean(Deno.env.get('CINETPAY_API_KEY') && Deno.env.get('CINETPAY_SITE_ID')),
          fedapay: Boolean(Deno.env.get('FEDAPAY_SECRET_KEY')),
        },
      });
    }

    if (action === 'ai_assist') {
      const prompt = String(p?.prompt || '').trim();
      if (!prompt) return json({ error: 'Prompt required' }, 400);
      const gKey = Deno.env.get('GEMINI_API_KEY');
      if (gKey) {
        const r = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${gKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
          },
        );
        const d = await r.json();
        const text = d?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        return json({ ok: r.ok, provider: 'gemini', text });
      }
      return json({ ok: false, status: 'awaiting_ai_key', message: 'Configure GEMINI_API_KEY in Supabase secrets.' }, 424);
    }

    if (action === 'notify_email') {
      const rKey = Deno.env.get('RESEND_API_KEY');
      if (!rKey) return json({ ok: false, status: 'awaiting_resend_key' }, 424);
      const from = Deno.env.get('HX_NOTIFY_FROM') || 'HORIZONXPERT <onboarding@resend.dev>';
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${rKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from, to: [p.to], subject: p.subject, html: p.html }),
      });
      return json({ ok: r.ok, data: await r.json() }, r.ok ? 200 : 502);
    }

    if (action === 'checkout_init') {
      const provider = String(p?.provider || 'cinetpay');
      const amount = Number(p?.amount_xof || 0);
      if (amount < 500) return json({ error: 'Minimum amount 500 XOF' }, 400);
      if (provider === 'cinetpay') {
        const apiKey = Deno.env.get('CINETPAY_API_KEY');
        const siteId = Deno.env.get('CINETPAY_SITE_ID');
        if (!apiKey || !siteId) return json({ ok: false, status: 'awaiting_merchant_keys', provider: 'cinetpay' }, 424);
        const txId = `HX-${Date.now()}`;
        const r = await fetch('https://api-checkout.cinetpay.com/v2/payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            apikey: apiKey, site_id: siteId, transaction_id: txId,
            amount, currency: 'XOF', description: p.description || 'HorizonXpert',
            return_url: p.return_url || 'https://horizonxpert.netlify.app/crowdfunding',
            notify_url: p.notify_url || 'https://wcwpvfizxzrbsydmqhhc.supabase.co/functions/v1/hx-ecosystem-gateway',
            channels: 'ALL',
          }),
        });
        return json({ ok: r.ok, transaction_id: txId, data: await r.json() }, r.ok ? 200 : 502);
      }
      return json({ ok: false, status: 'awaiting_merchant_keys', provider }, 424);
    }

    return json({ error: 'Unknown action' }, 400);
  } catch (err) {
    return json({ error: err instanceof Error ? err.message : 'Server error' }, 500);
  }
});
