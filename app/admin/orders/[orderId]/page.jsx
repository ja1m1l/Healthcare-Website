'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  ArrowLeft,
  Package,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  RefreshCw,
  User,
  Calendar,
  DollarSign,
  Mail,
  Phone,
  MapPin,
  Pill
} from 'lucide-react'

const ADMIN_EMAIL = "jaimilpatel2005@gmail.com"

export default function OrderDetailPage() {
  const router = useRouter()
  const params = useParams()
  const orderId = params.orderId
  
  const [order, setOrder] = useState(null)
  const [orderItems, setOrderItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    // Check authentication
    const storedUser = localStorage.getItem('user')
    if (!storedUser) {
      router.push('/auth/signin')
      return
    }
    
    if (orderId) {
      fetchOrderDetails()
    }
  }, [orderId])

  const fetchOrderDetails = async () => {
    try {
      setLoading(true)
      
      // Fetch order details
      const orderResponse = await fetch(`/api/admin/orders/${orderId}`, {
        headers: {
          'Authorization': `Bearer ${ADMIN_EMAIL}`
        }
      })
      
      if (!orderResponse.ok) {
        if (orderResponse.status === 404) {
          throw new Error('Order not found')
        }
        throw new Error('Failed to fetch order details')
      }
      
      const orderData = await orderResponse.json()
      setOrder(orderData.order)
      setOrderItems(orderData.orderItems || [])
      
    } catch (error) {
      console.error('Error fetching order details:', error)
      // Show error message or redirect back
      router.push('/admin/orders')
    } finally {
      setLoading(false)
    }
  }

  const updateOrderStatus = async (newStatus) => {
    try {
      setUpdating(true)
      
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${ADMIN_EMAIL}`
        },
        body: JSON.stringify({ status: newStatus })
      })
      
      if (!response.ok) {
        throw new Error('Failed to update order status')
      }
      
      const data = await response.json()
      
      // Update local state
      setOrder(prev => ({
        ...prev,
        order_status: newStatus
      }))
      
      console.log('Order status updated successfully:', data.message)
      
    } catch (error) {
      console.error('Error updating order status:', error)
      // You could show a toast notification here
    } finally {
      setUpdating(false)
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

  const getStatusOptions = (currentStatus) => {
    const allStatuses = [
      { value: 'pending', label: 'Pending', icon: Clock },
      { value: 'processing', label: 'Processing', icon: RefreshCw },
      { value: 'shipped', label: 'Shipped', icon: Truck },
      { value: 'delivered', label: 'Delivered', icon: CheckCircle },
      { value: 'cancelled', label: 'Cancelled', icon: XCircle }
    ]
    
    return allStatuses.filter(status => status.value !== currentStatus)
  }

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-50">
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 flex items-center justify-center">
            <div className="flex flex-col items-center space-y-2">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              <p className="text-sm text-gray-500">Loading order details...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="flex h-screen bg-gray-50">
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Order Not Found</h2>
              <p className="text-gray-500 mb-4">The order you're looking for doesn't exist.</p>
              <Button onClick={() => router.push('/admin/orders')}>
                Back to Orders
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm">
          <div className="flex items-center justify-between p-4">
            <Button 
              variant="ghost" 
              onClick={() => router.push('/admin/orders')}
              className="flex items-center"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Orders
            </Button>
            <h1 className="text-xl font-semibold text-gray-800">Order Details</h1>
            <div className="w-8"></div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Order Header */}
            <Card>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <CardTitle className="flex items-center">
                    <Package className="w-5 h-5 mr-2" />
                    Order #{order.id.substring(0, 8)}
                  </CardTitle>
                  <div className="mt-4 md:mt-0">
                    {getStatusBadge(order.order_status)}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Order Date</p>
                      <p className="font-medium">{new Date(order.created_at).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Total Amount</p>
                      <p className="font-medium">₹{order.total_amount?.toFixed(2) || '0.00'}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Customer</p>
                      <p className="font-medium">{order.user_name || order.user_email || 'Guest'}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Update Status Section */}
            <Card>
              <CardHeader>
                <CardTitle>Update Order Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {getStatusOptions(order.order_status).map((status) => {
                    const Icon = status.icon
                    return (
                      <Button
                        key={status.value}
                        variant="outline"
                        size="sm"
                        onClick={() => updateOrderStatus(status.value)}
                        disabled={updating}
                        className="flex items-center"
                      >
                        <Icon className="w-4 h-4 mr-2" />
                        {status.label}
                      </Button>
                    )
                  })}
                </div>
                {updating && (
                  <p className="text-sm text-gray-500 mt-2">Updating status...</p>
                )}
              </CardContent>
            </Card>

            {/* Customer Information */}
            {order.customer_info && (
              <Card>
                <CardHeader>
                  <CardTitle>Customer Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Name</p>
                        <p className="font-medium">{order.customer_info.name || order.user_name || 'N/A'}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Email</p>
                        <p className="font-medium">{order.customer_info.email || order.user_email || 'N/A'}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Phone</p>
                        <p className="font-medium">{order.customer_info.phone || 'N/A'}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Address</p>
                        <p className="font-medium">{order.customer_info.address || order.shipping_address || 'N/A'}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Order Items */}
            <Card>
              <CardHeader>
                <CardTitle>Order Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {orderItems.length > 0 ? (
                        orderItems.map((item) => (
                          <tr key={item.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <Pill className="w-4 h-4 mr-2 text-gray-400" />
                                <div>
                                  <p className="text-sm font-medium text-gray-900">{item.name}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {item.quantity}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              ₹{item.price?.toFixed(2) || '0.00'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              ₹{(item.quantity * item.price)?.toFixed(2) || '0.00'}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="px-6 py-8 text-center text-sm text-gray-500">
                            No items found for this order
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
