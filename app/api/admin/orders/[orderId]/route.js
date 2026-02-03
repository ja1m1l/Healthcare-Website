import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

const ADMIN_EMAIL = "jaimilpatel2005@gmail.com"

async function verifyAdminAuth(req) {
  try {
    // Get authorization header
    const authHeader = req.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null
    }

    const token = authHeader.substring(7)
    
    // For simplicity, we'll use the token as email (in production, use proper JWT)
    if (token === ADMIN_EMAIL) {
      return { email: ADMIN_EMAIL }
    }
    
    return null
  } catch (error) {
    console.error("Auth verification error:", error)
    return null
  }
}

export async function GET(req, { params }) {
  try {
    // Verify admin authentication
    const admin = await verifyAdminAuth(req)
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { orderId } = await params

    if (!orderId) {
      return NextResponse.json({ error: "Order ID is required" }, { status: 400 })
    }

    // Fetch order details with user info
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .select(`
        *,
        users (
          id,
          name,
          email
        )
      `)
      .eq('id', orderId)
      .single()

    if (orderError) {
      console.error("Error fetching order:", orderError)
      if (orderError.code === 'PGRST116') {
        return NextResponse.json({ error: "Order not found" }, { status: 404 })
      }
      return NextResponse.json({ error: "Failed to fetch order" }, { status: 500 })
    }

    // Fetch order items
    const { data: orderItems, error: itemsError } = await supabase
      .from('order_items')
      .select('*')
      .eq('order_id', orderId)

    if (itemsError) {
      console.error("Error fetching order items:", itemsError)
      return NextResponse.json({ error: "Failed to fetch order items" }, { status: 500 })
    }

    return NextResponse.json({ 
      success: true, 
      order: {
        ...order,
        user_name: order.users?.name || null,
        user_email: order.users?.email || null
      },
      orderItems: orderItems || []
    })
  } catch (error) {
    console.error("Error in order details API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PATCH(req, { params }) {
  try {
    console.log("PATCH request received")
    
    // Verify admin authentication
    const admin = await verifyAdminAuth(req)
    if (!admin) {
      console.log("Unauthorized")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { orderId } = await params
    console.log("Order ID:", orderId)
    
    const { status } = await req.json()
    console.log("New status:", status)

    if (!orderId) {
      console.log("Missing orderId")
      return NextResponse.json({ error: "Order ID is required" }, { status: 400 })
    }

    if (!status) {
      console.log("Missing status")
      return NextResponse.json({ error: "Status is required" }, { status: 400 })
    }

    const validStatuses = ['processing', 'shipped', 'delivered', 'cancelled', 'pending']
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 })
    }

    // Update order status
    const { data: order, error: updateError } = await supabase
      .from('orders')
      .update({ 
        order_status: status
      })
      .eq('id', orderId)
      .select()
      .single()

    if (updateError) {
      console.error("Error updating order:", updateError)
      return NextResponse.json({ error: "Failed to update order", details: updateError.message }, { status: 500 })
    }

    return NextResponse.json({ 
      success: true, 
      order,
      message: "Order status updated successfully" 
    })
  } catch (error) {
    console.error("Error in order update API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(req, { params }) {
  try {
    // Verify admin authentication
    const admin = await verifyAdminAuth(req)
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Await params to get orderId
    const { orderId } = await params

    if (!orderId) {
      return NextResponse.json({ error: "Order ID is required" }, { status: 400 })
    }

    // First, delete order items
    const { error: itemsError } = await supabase
      .from('order_items')
      .delete()
      .eq('order_id', orderId)

    if (itemsError) {
      console.error("Error deleting order items:", itemsError)
      return NextResponse.json({ error: "Failed to delete order items" }, { status: 500 })
    }

    // Then delete the order
    const { error: orderError } = await supabase
      .from('orders')
      .delete()
      .eq('id', orderId)

    if (orderError) {
      console.error("Error deleting order:", orderError)
      return NextResponse.json({ error: "Failed to delete order" }, { status: 500 })
    }

    return NextResponse.json({ 
      success: true,
      message: "Order deleted successfully"
    })

  } catch (error) {
    console.error("Error in order deletion API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
