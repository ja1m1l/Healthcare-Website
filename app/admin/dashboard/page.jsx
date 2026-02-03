"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useRouter } from "next/navigation"
import { Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { 
  LayoutDashboard,
  Package,
  Users,
  DollarSign,
  CheckCircle,
  Clock,
  ShoppingCart,
  BarChart3,
  Settings,
  Search,
  Bell,
  Menu,
  X,
  RefreshCw,
  Truck,
  XCircle,
  LogOut,
  MoreVertical
} from "lucide-react"

const ADMIN_EMAIL = "jaimilpatel2005@gmail.com"

export default function AdminDashboard() {
  const router = useRouter()
  const [orders, setOrders] = useState([])
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [loading, setLoading] = useState(false)
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    completedOrders: 0,
    todayOrders: 0,
    weeklyRevenue: 0,
    totalCustomers: 0,
    avgOrderValue: 0
  })

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    
    if (!storedUser) {
      router.replace("/auth/signin")
      return
    }
    
    try {
      const user = JSON.parse(storedUser)
      const userEmail = (user.email || "").trim().toLowerCase()
      
      if (userEmail === ADMIN_EMAIL.toLowerCase()) {
        setIsAuthorized(true)
      } else {
        router.replace("/")
      }
    } catch (error) {
      router.replace("/auth/signin")
    }
  }, [router])

  useEffect(() => {
    if (isAuthorized) {
      fetchOrders()
    }
  }, [isAuthorized])

  const fetchOrders = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/admin/orders", {
        headers: {
          'Authorization': `Bearer ${ADMIN_EMAIL}`
        }
      })
      if (!response.ok) throw new Error("Failed to fetch orders")
      
      const data = await response.json()
      setOrders(data.orders || [])
      
      const ordersData = data.orders || []
      const today = new Date().toISOString().split('T')[0]
      const todayOrders = ordersData.filter(order => 
        order.created_at && order.created_at.startsWith(today)
      ).length
      
      const uniqueCustomers = new Set(ordersData.map(order => order.user_email).filter(Boolean)).size
      const avgOrderValue = ordersData.length > 0 
        ? Math.round(ordersData.reduce((sum, order) => sum + (order.total_amount || 0), 0) / ordersData.length)
        : 0
      
      setStats({
        totalOrders: data.stats?.totalOrders || ordersData.length,
        totalRevenue: data.stats?.totalRevenue || ordersData.reduce((sum, order) => sum + (order.total_amount || 0), 0),
        pendingOrders: data.stats?.pendingOrders || ordersData.filter(order => order.order_status === 'pending').length,
        completedOrders: data.stats?.completedOrders || ordersData.filter(order => order.order_status === 'delivered').length,
        todayOrders: todayOrders,
        weeklyRevenue: data.stats?.weeklyRevenue || 0,
        totalCustomers: uniqueCustomers,
        avgOrderValue: avgOrderValue
      })
    } catch (error) {
      console.error("Error fetching orders:", error)
    } finally {
      setLoading(false)
    }
  }

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      console.log("Updating order:", orderId, "to status:", newStatus)
      
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${ADMIN_EMAIL}`
        },
        body: JSON.stringify({ status: newStatus }),
      })

      console.log("Response status:", response.status)
      
      if (!response.ok) {
        const errorData = await response.json()
        console.error("Error response:", errorData)
        throw new Error(errorData.error || "Failed to update order")
      }
      
      // Update local state to reflect the change immediately
      setOrders(prevOrders => 
        prevOrders.map(order => 
          order.id === orderId 
            ? { ...order, order_status: newStatus }
            : order
        )
      )
      
      // Update stats based on the status change
      const updatedOrder = orders.find(order => order.id === orderId)
      if (updatedOrder) {
        setStats(prevStats => {
          const newStats = { ...prevStats }
          
          // Decrease old status count
          if (updatedOrder.order_status === 'pending') newStats.pendingOrders--
          if (updatedOrder.order_status === 'delivered') newStats.completedOrders--
          
          // Increase new status count
          if (newStatus === 'pending') newStats.pendingOrders++
          if (newStatus === 'delivered') newStats.completedOrders++
          
          return newStats
        })
      }
      
      toast.success(`Order status updated to ${newStatus}`)
    } catch (error) {
      console.error("Error updating order:", error)
      toast.error("Failed to update order status")
    }
  }
  const deleteOrder = async (orderId) => {
    if (!confirm('Are you sure you want to delete this order? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${ADMIN_EMAIL}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to delete order');
      }

      // Update the local state to remove the deleted order
      setOrders(prevOrders => {
        const updatedOrders = prevOrders.filter(order => order.id !== orderId);
        
        // Update stats based on the deleted order
        const deletedOrder = prevOrders.find(order => order.id === orderId);
        if (deletedOrder) {
          setStats(prevStats => ({
            ...prevStats,
            totalOrders: prevStats.totalOrders - 1,
            pendingOrders: prevStats.pendingOrders - (deletedOrder.order_status === 'pending' ? 1 : 0),
            completedOrders: prevStats.completedOrders - (deletedOrder.order_status === 'delivered' ? 1 : 0),
            todayOrders: prevStats.todayOrders - (new Date(deletedOrder.created_at).toDateString() === new Date().toDateString() ? 1 : 0)
          }));
        }
        
        return updatedOrders;
      });

      toast.success('Order deleted successfully');
    } catch (error) {
      console.error('Error deleting order:', error);
      toast.error('Failed to delete order');
    }
  }

  const getStatusBadge = (status) => {
    const statusMap = {
      'pending': { bg: 'bg-yellow-100 text-yellow-800', icon: Clock },
      'processing': { bg: 'bg-blue-100 text-blue-800', icon: RefreshCw },
      'shipped': { bg: 'bg-purple-100 text-purple-800', icon: Truck },
      'delivered': { bg: 'bg-green-100 text-green-800', icon: CheckCircle },
      'cancelled': { bg: 'bg-red-100 text-red-800', icon: XCircle }
    }
    
    const statusInfo = statusMap[status] || { bg: 'bg-gray-100 text-gray-800', icon: Clock }
    const Icon = statusInfo.icon
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusInfo.bg}`}>
        <Icon className="w-3 h-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  const navigation = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '#', current: true },
    { name: 'Orders', icon: Package, href: '#', current: false },
    { name: 'Customers', icon: Users, href: '#', current: false },
    { name: 'Products', icon: ShoppingCart, href: '#', current: false },
    { name: 'Analytics', icon: BarChart3, href: '#', current: false },
    { name: 'Settings', icon: Settings, href: '#', current: false },
  ]

  const orderStats = [
    { title: "Total Orders", value: stats.totalOrders, icon: <Package className="w-6 h-6" />, color: "bg-blue-100 text-blue-600" },
    { title: "Total Revenue", value: `₹${stats.totalRevenue.toLocaleString('en-IN')}`, icon: <DollarSign className="w-6 h-6" />, color: "bg-green-100 text-green-600" },
    { title: "Pending Orders", value: stats.pendingOrders, icon: <Clock className="w-6 h-6" />, color: "bg-yellow-100 text-yellow-600" },
    { title: "Completed Orders", value: stats.completedOrders, icon: <CheckCircle className="w-6 h-6" />, color: "bg-purple-100 text-purple-600" },
    { title: "Today's Orders", value: stats.todayOrders, icon: <ShoppingCart className="w-6 h-6" />, color: "bg-indigo-100 text-indigo-600" },
    { title: "Total Customers", value: stats.totalCustomers, icon: <Users className="w-6 h-6" />, color: "bg-pink-100 text-pink-600" },
  ]

  const recentOrders = orders.slice(0, 5)

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Verifying admin access...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Main Content - Full Width */}
      <div className="flex-1 flex flex-col overflow-hidden w-full">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search orders..."
                  className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <button 
                onClick={fetchOrders}
                disabled={loading}
                className="p-2 rounded-full hover:bg-gray-100 relative"
              >
                <RefreshCw className={`h-5 w-5 text-gray-600 ${loading ? 'animate-spin' : ''}`} />
              </button>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    localStorage.removeItem("user")
                    localStorage.removeItem("cart")
                    localStorage.removeItem("cartItems")
                    window.location.href = "/auth/signin"
                  }}
                  className="p-2 rounded-full hover:bg-gray-100 relative"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5 text-gray-600" />
                </button>
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-blue-600 font-medium">
                    {ADMIN_EMAIL.substring(0, 2).toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6 bg-white rounded-tl-3xl">
          {/* Welcome Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome back!</h2>
            <p className="text-gray-600">Here's what's happening with your store today</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
            {orderStats.map((stat, index) => (
              <Card key={index} className="shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-lg ${stat.color} bg-opacity-20`}>
                      {stat.icon}
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">{stat.title}</p>
                      <p className="text-lg font-bold">{stat.value}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent Orders */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Recent Orders</h3>
              <Button 
                variant="ghost"
                className="text-blue-600 hover:text-blue-800 p-0 h-auto text-sm font-medium hover:bg-transparent"
                onClick={() => router.push('/admin/orders')}
              >
                View All
              </Button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                
                <tbody className="bg-white divide-y divide-gray-200">
                  {recentOrders.length > 0 ? (
                    recentOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{order.id.substring(0, 8)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {order.user_email || 'Guest'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(order.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          ${order.total_amount?.toFixed(2) || '0.00'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(order.order_status || 'pending')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <Button 
                              variant="ghost"
                              size="sm"
                              className="text-blue-600 hover:text-blue-800 p-1 h-8 w-8"
                              onClick={() => router.push(`/admin/orders/${order.id}`)}
                            >
                              View
                            </Button>
                            
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button 
                                  variant="ghost"
                                  size="sm"
                                  className="text-green-600 hover:text-green-800 p-1 h-8 w-8"
                                >
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem 
                                  onClick={() => updateOrderStatus(order.id, 'pending')}
                                  className="text-yellow-600"
                                >
                                  <Clock className="h-4 w-4 mr-2" />
                                  Mark as Pending
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={() => updateOrderStatus(order.id, 'processing')}
                                  className="text-blue-600"
                                >
                                  <RefreshCw className="h-4 w-4 mr-2" />
                                  Mark as Processing
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={() => updateOrderStatus(order.id, 'shipped')}
                                  className="text-purple-600"
                                >
                                  <Truck className="h-4 w-4 mr-2" />
                                  Mark as Shipped
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={() => updateOrderStatus(order.id, 'delivered')}
                                  className="text-green-600"
                                >
                                  <CheckCircle className="h-4 w-4 mr-2" />
                                  Mark as Delivered
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={() => updateOrderStatus(order.id, 'cancelled')}
                                  className="text-red-600"
                                >
                                  <XCircle className="h-4 w-4 mr-2" />
                                  Cancel Order
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                            
                            <Button 
                              variant="ghost"
                              size="sm"
                              className="text-red-600 hover:text-red-800 p-1 h-8 w-8"
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteOrder(order.id);
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="px-6 py-4 text-center text-sm text-gray-500">
                        {loading ? 'Loading orders...' : 'No recent orders found'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          

          {/* Charts Row */}
          <div className="mt-8"></div> {/* Add space before charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Order Status */}
            <Card className="p-6">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-lg font-semibold">Order Status</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-64 flex items-center justify-center text-gray-400">
                  Order Status Chart Placeholder
                </div>
              </CardContent>
            </Card>

            {/* Revenue Overview */}
            <Card className="p-6">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-lg font-semibold">Revenue Overview</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-64 flex items-center justify-center text-gray-400">
                  Revenue Chart Placeholder
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}