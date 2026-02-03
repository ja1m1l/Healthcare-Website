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
      const { data: users } = await supabase
        .from('users')
        .select('id')
        .eq('email', userEmail)
        .limit(1)
      
      if (users && users.length > 0) {
        userId = users[0].id
      }
    }

    const subtotal = Number(items.reduce((s, it) => s + it.price * (it.quantity || 1), 0))
    const shippingCost = subtotal > 500 ? 0 : 50
    const finalAmount = subtotal + shippingCost
    const paymentStatus = paymentMethod === "cash" ? "pending" : "completed"
    const orderStatus = "processing"
    const orderId = crypto.randomUUID()

    // Insert order
    const { error: orderError } = await supabase
      .from('orders')
      .insert({
        id: orderId,
        user_id: userId,
        subtotal: subtotal,
        shipping_cost: shippingCost,
        total_amount: finalAmount,
        shipping_address: shippingAddress,
        payment_method: paymentMethod,
        payment_status: paymentStatus,
        order_status: orderStatus
      })

    if (orderError) {
      console.error("Error inserting order:", orderError)
      throw new Error("Failed to create order")
    }

    // Insert order items
    for (const it of items) {
      const itemId = crypto.randomUUID()
      const { error: itemError } = await supabase
        .from('order_items')
        .insert({
          id: itemId,
          order_id: orderId,
          item_id: it.id,
          name: it.name,
          price: it.price,
          quantity: it.quantity || 1
        })

      if (itemError) {
        console.error("Error inserting order item:", itemError)
        throw new Error("Failed to create order item")
      }
    }

    return NextResponse.json({ success: true, orderId, message: "Order placed successfully" })
  } catch (error) {
    console.error("Error in checkout:", error)
    return NextResponse.json({ error: "An unexpected error occurred", message: error.message }, { status: 500 })
  }
}
