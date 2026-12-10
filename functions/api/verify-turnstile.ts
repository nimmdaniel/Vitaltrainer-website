// POST /api/verify-turnstile { token } -> Cloudflare siteverify
// Secret kommt aus dem Pages-Secret TURNSTILE_SECRET.
export async function onRequestPost({ request, env }: any) {
  const { token } = await request.json().catch(() => ({}));
  if (!token) return new Response(JSON.stringify({ success: false, error: "missing-token" }), { status: 400 });

  const form = new URLSearchParams();
  form.set("secret", env.TURNSTILE_SECRET);
  form.set("response", token);

  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: form,
  });
  const data = await res.json();
  return new Response(JSON.stringify(data), {
    status: data.success ? 200 : 403,
    headers: { "Content-Type": "application/json" },
  });
}
