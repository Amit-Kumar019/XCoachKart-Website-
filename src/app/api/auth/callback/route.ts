import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get("code");
    const accountsServer = searchParams.get("accounts-server") || process.env.ZOHO_ACCOUNTS_URL || "https://accounts.zoho.in";

    if (!code) {
      return NextResponse.json(
        { success: false, error: "Authorization code (code) is missing in the query parameters." },
        { status: 400 }
      );
    }

    const clientId = process.env.ZOHO_CLIENT_ID;
    const clientSecret = process.env.ZOHO_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
      return NextResponse.json(
        { 
          success: false, 
          error: "ZOHO_CLIENT_ID and ZOHO_CLIENT_SECRET must be configured in your .env.local file first before accessing this callback." 
        },
        { status: 500 }
      );
    }

    // Determine the redirect URI dynamically from the request URL
    const requestUrl = new URL(request.url);
    const redirectUri = `${requestUrl.protocol}//${requestUrl.host}/api/auth/callback`;

    console.log(`[Zoho OAuth Callback] Exchanging authorization code for tokens.`);
    console.log(`[Zoho OAuth Callback] Redirect URI: ${redirectUri}`);

    const tokenParams = new URLSearchParams({
      code: code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
    });

    const tokenRes = await fetch(`${accountsServer}/oauth/v2/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: tokenParams.toString(),
    });

    const tokenData = await tokenRes.json();

    if (!tokenRes.ok || tokenData.error) {
      console.error(`[Zoho OAuth Callback] Token exchange failed:`, tokenData);
      return NextResponse.json(
        { 
          success: false, 
          error: tokenData.error || "Failed to exchange authorization code for refresh token.",
          details: tokenData
        },
        { status: 502 }
      );
    }

    // Return the refresh token so the developer can copy-paste it into .env.local
    return NextResponse.json({
      success: true,
      message: "OAuth authorization successful! Copy the ZOHO_REFRESH_TOKEN below and save it to your .env.local file.",
      credentials_to_save: {
        ZOHO_REFRESH_TOKEN: tokenData.refresh_token || "Use your existing refresh token (Zoho only issues a refresh token on the first authorization request).",
        ZOHO_ACCESS_TOKEN: tokenData.access_token,
        expires_in: tokenData.expires_in,
      },
      full_response: tokenData
    });

  } catch (error: any) {
    console.error("[Zoho OAuth Callback] Critical error in auth callback route:", error);
    return NextResponse.json(
      { success: false, error: error.message || "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
