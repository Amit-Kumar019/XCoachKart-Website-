import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const webhookUrl = process.env.ZOHO_WEBHOOK_URL;
    
    if (webhookUrl) {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.fullName || "",
          phone: data.phoneNumber || "",
          location: data.locationArea || "",
          goal: data.fitnessGoal || "",
          submittedAt: new Date().toISOString(),
        }),
      });
      
      if (!response.ok) {
        throw new Error(`Zoho Webhook responded with status: ${response.status}`);
      }
    }
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Booking API Route Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
