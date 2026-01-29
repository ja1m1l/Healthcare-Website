import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function POST(req) {
  try {
    const { items, shippingAddress, userEmail, paymentMethod } = await req.json()

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "No items provided" }, { status: 400 })
    }
    if (!shippingAddress || !paymentMethod) {
      return NextResponse.json({ error: "Missing shipping or payment method" }, { status: 400 })
    }

    let userId = null
    if (userEmail) {
      const users = await sql`SELECT id FROM users WHERE email = ${userEmail} LIMIT 1`
      if (users.length > 0) userId = users[0].id
    }

    const subtotal = Number(items.reduce((s, it) => s + it.price * (it.quantity || 1), 0))
    const shippingCost = subtotal > 500 ? 0 : 50
    const finalAmount = subtotal + shippingCost
    const paymentStatus = paymentMethod === "cash" ? "pending" : "completed"
    const orderStatus = "processing"

    const orderId = crypto.randomUUID()

    await sql.begin(async (trx) => {
      await trx`INSERT INTO orders (id, user_id, subtotal, shipping_cost, total_amount, shipping_address, payment_method, payment_status, order_status)
                VALUES (${orderId}, ${userId}, ${subtotal}, ${shippingCost}, ${finalAmount}, ${shippingAddress}, ${paymentMethod}, ${paymentStatus}, ${orderStatus})`

      for (const it of items) {
        const itemId = crypto.randomUUID()
        await trx`INSERT INTO order_items (id, order_id, item_id, name, price, quantity)
                  VALUES (${itemId}, ${orderId}, ${it.id}, ${it.name}, ${it.price}, ${it.quantity || 1})`
      }
    })

    return NextResponse.json({ success: true, orderId, message: "Order placed successfully" })
  } catch (error) {
    console.error("Error in order creation:", error)
    return NextResponse.json({ error: "An unexpected error occurred", message: error.message }, { status: 500 })
  }
}
