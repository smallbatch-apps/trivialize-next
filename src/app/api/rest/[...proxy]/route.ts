import { type NextRequest } from "next/server";

const camelToSnake = (obj: any): any => {
  if (Array.isArray(obj)) {
    return obj.map(camelToSnake); // Recursively apply camelToSnake for arrays
  } else if (obj !== null && typeof obj === "object") {
    return Object.keys(obj).reduce((acc: any, key: string) => {
      const snakeKey = key.replace(
        /[A-Z]/g,
        (letter) => `_${letter.toLowerCase()}`
      );
      acc[snakeKey] = camelToSnake(obj[key]); // Recursively handle nested objects
      return acc;
    }, {});
  }
  return obj; // Return the value unchanged if it's not an object or array
};

const snakeToCamel = (obj: any): any => {
  if (Array.isArray(obj)) {
    return obj.map(snakeToCamel); // Recursively apply snakeToCamel for arrays
  } else if (obj !== null && typeof obj === "object") {
    return Object.keys(obj).reduce((acc: any, key: string) => {
      const camelKey = key.replace(/_([a-z])/g, (_, letter) =>
        letter.toUpperCase()
      );
      acc[camelKey] = snakeToCamel(obj[key]); // Recursively handle nested objects
      return acc;
    }, {});
  }
  return obj; // Return the value unchanged if it's not an object or array
};

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ proxy: string[] }> }
) {
  const resolvedParams = await params;
  return handleRequest(req, { proxy: resolvedParams.proxy });
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ proxy: string[] }> }
) {
  const resolvedParams = await params;
  return handleRequest(req, { proxy: resolvedParams.proxy });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ proxy: string[] }> }
) {
  const resolvedParams = await params;
  return handleRequest(req, { proxy: resolvedParams.proxy });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ proxy: string[] }> }
) {
  const resolvedParams = await params;
  return handleRequest(req, { proxy: resolvedParams.proxy });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ proxy: string[] }> }
) {
  const resolvedParams = await params;
  return handleRequest(req, { proxy: resolvedParams.proxy });
}

export async function handleRequest(req: NextRequest, query: any) {
  const { searchParams } = req.nextUrl;
  const method = req.method.toUpperCase();
  const headers = Object.fromEntries(req.headers.entries());

  // Capture debug info (only logged on error)
  const debugInfo = {
    method,
    proxy: query.proxy,
    backendUrl: process.env.GO_BACKEND_URL,
    hasToken: false,
  };

  const token = req.cookies.get("token");
  if (token) {
    headers["Authorization"] = `Bearer ${token.value}`;
    debugInfo.hasToken = true;
  }

  const params = searchParams.size > 0 ? "?" + searchParams.toString() : "";
  const path = query.proxy.join("/");
  const url = `${process.env.GO_BACKEND_URL}/api/${path}${params}`;

  const fetchOptions: RequestInit = {
    method,
    headers: {
      ...headers,
      "Content-Type": "application/json",
    },
    ...(method !== "GET" && {
      body: JSON.stringify(await req.json()),
    }),
  };

  try {
    const fetchResponse = await fetch(url, fetchOptions);
    const responseBody = await fetchResponse.json();

    // Log errors from backend (4xx, 5xx)
    if (fetchResponse.status >= 400) {
      console.error("=== Backend Error Response ===");
      console.error("Status:", fetchResponse.status);
      console.error("Debug Info:", debugInfo);
      console.error("URL:", url);
      console.error("Response:", responseBody);
      console.error("=============================");
    }

    const body = JSON.stringify(responseBody);
    const responseHeaders = new Headers(fetchResponse.headers);
    // Remove Content-Length header - let Response calculate it correctly
    responseHeaders.delete("content-length");
    return new Response(body, {
      status: fetchResponse.status,
      headers: responseHeaders,
    });
  } catch (error: unknown) {
    console.error("=== Proxy Error ===");
    console.error("Debug Info:", debugInfo);
    console.error("URL that failed:", url);
    console.error("Error:", error);
    console.error("==================");
    return new Response(
      JSON.stringify({ message: "An unknown error occurred", error: String(error) }),
      { status: 500 }
    );
  }
}
