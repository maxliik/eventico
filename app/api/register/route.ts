import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { Resend } from "resend"

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const {
      fullName,
      phoneNumber,
      email,
      currentStatus,
      currentStatusOther,
      hasHostExperience,
      yearsOfExperience,
      mainObjective,
      mainObjectiveOther,
    } = data

    const { data: existingRegistration } = await supabase
      .from("registrations")
      .select("id, email")
      .eq("email", email)
      .single()

    if (existingRegistration) {
      return NextResponse.json(
        { success: false, message: "This email is already registered for the event." },
        { status: 400 },
      )
    }

    // Save to Supabase database
    const { data: registration, error } = await supabase
      .from("registrations")
      .insert([
        {
          full_name: fullName,
          phone_number: phoneNumber,
          email: email,
          current_status: currentStatus,
          current_status_other: currentStatusOther || null,
          has_host_experience: hasHostExperience === "yes",
          years_of_experience: yearsOfExperience,
          main_objective: mainObjective,
          main_objective_other: mainObjectiveOther || null,
          status: "pending",
        },
      ])
      .select()
      .single()

    if (error) {
      console.error("Database error:", error)
      return NextResponse.json({ success: false, message: error.message }, { status: 500 })
    }

    try {
      await resend.emails.send({
        from: "EVENTICO <onboarding@resend.dev>",
        to: email,
        subject: "Registration Confirmed - Communication & Commercial Event",
        html: `<!DOCTYPE html>
<html>
  <body style="margin:0; padding:0; background-color:#ffffff; font-family:Arial, Helvetica, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" role="presentation" 
                 style="background-color:#ffffff; color:#000000; border:2px solid #325760; border-radius:8px; overflow:hidden;">
            <tr>
              <td style="padding:0;">
                <img src="https://i.imgur.com/anf02g3.gif" alt="Event Header" width="100%" style="display:block; border:none; border-radius:0;">
              </td>
            </tr>
            <tr>
              <td style="padding:25px; text-align:center; border-bottom:1px solid #eeeeee;">
                <h1 style="margin:0; font-size:26px; color:#325760;">
                  Communication & Commercial Event
                </h1>
                <p style="margin:10px 0 0 0; font-size:14px; color:#555555;">
                  Hosted at HIS University Algiers
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 25px; font-size:15px; line-height:1.6; color:#333333; border-bottom:1px solid #eeeeee;">
                Dear <strong>${fullName}</strong>,<br><br>
                We are pleased to confirm your registration for the <strong>Communication & Commercial Event</strong>,
                a professional event designed to provide practical knowledge and real-world insights
                through interactive workshops.
                <br><br>
                <strong>📅 Date:</strong> 27th of December<br>
                <strong>⏰ Time:</strong> 9:00 AM<br>
                <strong>📍 Location:</strong> HIS University Algiers
              </td>
            </tr>
            <tr>
              <td style="padding:25px; border-bottom:1px solid #eeeeee;">
                <h2 style="margin:0 0 10px 0; font-size:20px; color:#325760;">
                  Workshop 1: Event Management
                </h2>
                <p style="margin:0 0 15px 0; font-size:14px; line-height:1.6; color:#444444;">
                  This workshop focuses on the fundamentals of event management, covering planning,
                  organization, coordination, and execution. Participants will gain practical insights
                  into managing events efficiently and professionally.
                </p>
                <img src="https://i.imgur.com/98k7si9.png" alt="Event Management Workshop"
                     width="100%" style="display:block; border-radius:6px;">
              </td>
            </tr>
            <tr>
              <td style="padding:25px; border-bottom:1px solid #eeeeee;">
                <h2 style="margin:0 0 10px 0; font-size:20px; color:#325760;">
                  Workshop 2: Hospitality
                </h2>
                <p style="margin:0 0 15px 0; font-size:14px; line-height:1.6; color:#444444;">
                  This workshop introduces participants to the field of hospitality,
                  highlighting service standards, customer experience, and career opportunities
                  within the hospitality industry.
                </p>
                <img src="https://i.imgur.com/hk0CJ7Z.jpeg" alt="Hospitality Workshop"
                     width="100%" style="display:block; border-radius:6px;">
              </td>
            </tr>
            <tr>
              <td style="padding:20px; text-align:center; font-size:12px; color:#777777; background-color:#f4f4f4;">
                <p style="margin:0;">© 2025 Communication & Commercial Event</p>
                <p style="margin:5px 0 0 0;">Hosted at HIS University Algiers</p>
                <p style="margin:5px 0 0 0;">For inquiries: <a href="mailto:eventicooalgeria@gmail.com" style="color:#325760; text-decoration:none;">eventicooalgeria@gmail.com</a></p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
      })
    } catch (emailError) {
      console.error("Email error:", emailError)
      // Don't fail the registration if email fails
    }

    return NextResponse.json({ success: true, message: "Registration successful", data: registration })
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ success: false, message: "Registration failed" }, { status: 500 })
  }
}
