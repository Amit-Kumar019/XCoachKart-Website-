import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Validate incoming data
    if (!data.fullName || !data.phoneNumber || !data.locationArea || !data.fitnessGoal) {
      return NextResponse.json(
        { success: false, error: "Missing required form fields." },
        { status: 400 }
      );
    }

    const clientId = process.env.ZOHO_CLIENT_ID;
    const clientSecret = process.env.ZOHO_CLIENT_SECRET;
    const refreshToken = process.env.ZOHO_REFRESH_TOKEN;

    if (!clientId || !clientSecret || !refreshToken) {
      console.error("CRITICAL: Missing Zoho credentials in server environment variables.");
      return NextResponse.json(
        { success: false, error: "Server configuration issue. Please check API environment variables." },
        { status: 500 }
      );
    }

    const accountsUrl = process.env.ZOHO_ACCOUNTS_URL || "https://accounts.zoho.in";
    const biginApiUrl = process.env.BIGIN_API_URL || "https://www.biginapis.in/bigin/v1";

    console.log(`[Bigin Integration] Requesting access token from: ${accountsUrl}`);

    // 1. Generate access token using the refresh token
    const tokenParams = new URLSearchParams({
      refresh_token: refreshToken,
      client_id: clientId,
      client_secret: clientSecret,
      grant_type: "refresh_token",
    });

    const tokenRes = await fetch(`${accountsUrl}/oauth/v2/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: tokenParams.toString(),
    });

    if (!tokenRes.ok) {
      const errText = await tokenRes.text();
      console.error(`[Bigin Integration] Token exchange error:`, errText);
      return NextResponse.json(
        { success: false, error: "Failed to authenticate with Zoho CRM." },
        { status: 502 }
      );
    }

    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;

    if (!accessToken) {
      console.error(`[Bigin Integration] No access token received. Response:`, tokenData);
      return NextResponse.json(
        { success: false, error: "Authentication token was empty." },
        { status: 502 }
      );
    }

    console.log(`[Bigin Integration] Access token generated successfully. Creating contact at: ${biginApiUrl}/Contacts`);

    // 2. Create Contact in Zoho Bigin using standard REST API
    const contactRes = await fetch(`${biginApiUrl}/Contacts`, {
      method: "POST",
      headers: {
        "Authorization": `Zoho-oauthtoken ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: [
          {
            Last_Name: data.fullName.trim(),
            Phone: data.phoneNumber.trim(),
            Location: data.locationArea.trim(),
            Fitness_Goal: data.fitnessGoal,
          },
        ],
      }),
    });

    if (!contactRes.ok) {
      const errText = await contactRes.text();
      console.error(`[Bigin Integration] Bigin API record creation failed:`, errText);
      return NextResponse.json(
        { success: false, error: `CRM rejected record creation: status ${contactRes.status}` },
        { status: 502 }
      );
    }

    const contactData = await contactRes.json();

    if (!contactData.data || contactData.data.length === 0) {
      console.error(`[Bigin Integration] Empty data array from Bigin API:`, contactData);
      return NextResponse.json(
        { success: false, error: "No response details from CRM." },
        { status: 502 }
      );
    }

    const result = contactData.data[0];
    if (result.status === "error") {
      console.error(`[Bigin Integration] Contact creation payload error:`, result);
      return NextResponse.json(
        { success: false, error: `CRM Error: [${result.code}] ${result.message}` },
        { status: 400 }
      );
    }

    console.log(`[Bigin Integration] Lead successfully added to Zoho Bigin. ID: ${result.details?.id}`);
    return NextResponse.json({ success: true, recordId: result.details?.id });

  } catch (error: any) {
    console.error("Booking OAuth API Route Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "An unexpected server error occurred." },
      { status: 500 }
    );
  }
}
