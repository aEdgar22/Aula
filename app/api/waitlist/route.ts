export async function POST(req: Request) {
  const { email } = await req.json()

  if (!email || !email.includes("@")) {
    return Response.json({ error: "Email inválido" }, { status: 400 })
  }

  const res = await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: {
      "api-key": process.env.BREVO_API_KEY!,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      updateEnabled: true,
    }),
  })

  if (!res.ok && res.status !== 204) {
    return Response.json({ error: "Error al guardar" }, { status: 500 })
  }

  return Response.json({ ok: true })
}