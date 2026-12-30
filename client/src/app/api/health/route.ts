export const dynamic = "force-dynamic";

export async function GET() {
  const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL;
  const apiBaseUrl = configuredApiUrl
    ?.replace(/\/+$/, "")
    .replace(/\/api$/, "");

  if (!apiBaseUrl) {
    return Response.json(
      {
        success: false,
        message: "Backend URL is not configured",
      },
      { status: 503 },
    );
  }

  try {
    const backendResponse = await fetch(`${apiBaseUrl}/api/health`, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    return new Response(await backendResponse.text(), {
      status: backendResponse.status,
      headers: {
        "content-type":
          backendResponse.headers.get("content-type") ?? "application/json",
        "cache-control": "no-store",
      },
    });
  } catch (error) {
    console.error("Backend health check request failed:", error);

    return Response.json(
      {
        success: false,
        message: "Backend health check request failed",
      },
      { status: 502 },
    );
  }
}
