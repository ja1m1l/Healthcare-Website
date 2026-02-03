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

export async function GET(req) {
  try {
    // Verify admin authentication
    const admin = await verifyAdminAuth(req)
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Fetch orders with their items and user information
    const { data: orders, error: ordersError } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (
          id,
          item_id,
          name,
          price,
          quantity
        ),
        users (
          id,
          name,
          email
        )
      `)
      .order('created_at', { ascending: false })

    if (ordersError) {
      console.error("Error fetching orders:", ordersError)
      return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
    }

    // Calculate stats
    const stats = {
      totalOrders: orders.length,
      totalRevenue: orders.reduce((sum, order) => sum + (order.total_amount || 0), 0),
      pendingOrders: orders.filter(order => order.order_status === 'pending' || order.order_status === 'processing').length,
      completedOrders: orders.filter(order => order.order_status === 'delivered').length
    }

    // Format orders with items and user info
    const formattedOrders = orders.map(order => ({
      ...order,
      items: order.order_items || [],
      user_name: order.users?.name || 'Guest',
      user_email: order.users?.email || 'Guest'
    }))

    return NextResponse.json({
      orders: formattedOrders,
      stats
    })
  } catch (error) {
    console.error("Error in orders API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
