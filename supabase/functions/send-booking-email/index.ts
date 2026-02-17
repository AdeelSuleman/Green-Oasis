import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, phone, message } = await req.json();

    // Validate inputs
    if (!name || !email || !phone || !message) {
      return new Response(
        JSON.stringify({ error: "All fields are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (name.length > 100 || email.length > 255 || phone.length > 20 || message.length > 2000) {
      return new Response(
        JSON.stringify({ error: "Input too long" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Save booking to database
    const { data, error: dbError } = await supabase
      .from("bookings")
      .insert({ name, email, phone, message })
      .select()
      .single();

    if (dbError) {
      console.error("DB error:", dbError);
      return new Response(
        JSON.stringify({ error: "Failed to save booking" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Send confirmation email via Resend if API key is available
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    let emailSent = false;

    if (resendApiKey) {
      try {
        const emailRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: "Green Oasis <onboarding@resend.dev>",
            to: [email],
            subject: "شكراً لتواصلك - واحة الخضراء | Thank you - Green Oasis",
            html: `
              <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; border-radius: 12px;">
                <div style="background: linear-gradient(135deg, #2d5a27, #4a8c3f); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
                  <h1 style="color: white; margin: 0; font-size: 28px;">واحة الخضراء</h1>
                  <p style="color: #c8e6c9; margin: 5px 0 0;">Green Oasis</p>
                </div>
                <div style="background: white; padding: 30px; border-radius: 0 0 12px 12px;">
                  <h2 style="color: #2d5a27;">مرحباً ${name}! 👋</h2>
                  <p style="color: #555; line-height: 1.8;">شكراً لتواصلك معنا. لقد تم استلام رسالتك بنجاح وسيقوم فريقنا بالتواصل معك في أقرب وقت ممكن.</p>
                  <div style="background: #f0f7f0; padding: 20px; border-radius: 8px; margin: 20px 0; border-right: 4px solid #2d5a27;">
                    <p style="margin: 5px 0; color: #333;"><strong>الاسم:</strong> ${name}</p>
                    <p style="margin: 5px 0; color: #333;"><strong>الهاتف:</strong> ${phone}</p>
                    <p style="margin: 5px 0; color: #333;"><strong>الرسالة:</strong> ${message}</p>
                  </div>
                  <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
                  <p style="color: #999; font-size: 12px; text-align: center;">واحة الخضراء - لتنسيق الحدائق</p>
                </div>
              </div>
            `,
          }),
        });
        emailSent = emailRes.ok;
      } catch (emailError) {
        console.error("Email error:", emailError);
      }
    }

    return new Response(
      JSON.stringify({ success: true, booking: data, emailSent }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
