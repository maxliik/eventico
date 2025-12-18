import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const { status } = await request.json()

    const { data, error } = await supabase
      .from("registrations")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select()
      .single()

    if (error) {
      return NextResponse.json({ success: false, message: error.message }, { status: 500 })
    }

    // TODO: Send acceptance/decline email
    // if (status === 'accepted') {
    //   // Send acceptance email with QR code or ticket
    // } else if (status === 'declined') {
    //   // Send decline email
    // }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error("Update error:", error)
    return NextResponse.json({ success: false, message: "Failed to update registration" }, { status: 500 })
  }
}
