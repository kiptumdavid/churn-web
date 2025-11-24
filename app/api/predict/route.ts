import { NextResponse } from "next/server";

const EXTERNAL_API_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    console.log("base url", EXTERNAL_API_URL);
    // Forward the request to the R backend
    const res = await fetch(`${EXTERNAL_API_URL}/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Backend API returned ${res.status}: ${res.statusText}` },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Proxy error:", error);
    return NextResponse.json(
      { error: "Failed to connect to prediction service" },
      { status: 500 }
    );
  }
}

