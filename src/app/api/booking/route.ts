import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const webhookUrl = process.env.BIGIN_WEBHOOK_URL || process.env.NEXT_PUBLIC_BIGIN_FORM_URL;
    
    if (webhookUrl) {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          "Contact Name": data.fullName || "",
          "Phone": data.phoneNumber || "",
          "City": data.locationArea || "",
          "Address": data.locationArea || "",
          "Fitness Goal": data.fitnessGoal || "",
          "submittedAt": new Date().toISOString(),
        }),
      });
      
      if (!response.ok) {
        throw new Error(`Bigin Webhook responded with status: ${response.status}`);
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
