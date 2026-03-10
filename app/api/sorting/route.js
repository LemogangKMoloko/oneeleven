export async function POST(request) {
  try {

    const { data } = await request.json()

    if (!data || typeof data !== "string") {
      return Response.json(
        { error: "data must be a string" },
        { status: 400 }
      )
    }

    const sorted = data
      .toLowerCase()
      .split("")
      .sort()

    return Response.json({ word: sorted })

  } catch {
    return Response.json(
      { error: "Invalid request" },
      { status: 500 }
    )
  }
}