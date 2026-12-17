
import { useState } from 'react'
import { supabase } from './supabase'
import './OrderTracking.css'

function OrderTracking() {
  const [orderId, setOrderId] = useState('')
  const [email, setEmail] = useState('')
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function trackOrder(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setOrder(null)

    const { data, error } = await supabase.rpc('track_order', {
      p_order_id: orderId.trim(),
      p_email: email.trim()
    })

    setLoading(false)

    if (error) {
      setError('Unable to check your order. Please try again.')
      return
    }

    if (!data || data.length === 0) {
      setError('No matching order found. Please check your Order ID and email.')
      return
    }

    setOrder(data[0])
  }

  return (
    <main className="tracking-page">
      <div className="tracking-card">
        <h1>RIFT ASCEND</h1>
        <p className="tracking-subtitle">ORDER TRACKING</p>

        <h2>Track Your Order</h2>
        <p>Enter your Order ID and email address to check your order.</p>

        <form onSubmit={trackOrder}>
          <label>Order ID</label>
          <input
            type="text"
            value={orderId}
            onChange={e => setOrderId(e.target.value)}
            placeholder="Enter your Order ID"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'CHECKING...' : 'TRACK ORDER'}
          </button>
        </form>

        {error && <p className="tracking-error">{error}</p>}

        {order && (
          <div className="tracking-result">
            <h3>Order Details</h3>
            <p><strong>Order ID:</strong> {order.order_id}</p>
            <p><strong>Service:</strong> {order.service}</p>
            <p><strong>Order Status:</strong> {order.order_status}</p>
            <p><strong>Payment Status:</strong> {order.payment_status}</p>
            <p>
              <strong>Quoted Price:</strong>{' '}
              {order.quoted_price !== null
                ? `₱${Number(order.quoted_price).toLocaleString('en-PH')}`
                : 'Awaiting quotation'}
            </p>
            <p>
              <strong>Submitted:</strong>{' '}
              {new Date(order.submitted_at).toLocaleString('en-PH')}
            </p>
          </div>
        )}
      </div>
    </main>
  )
}

export default OrderTracking

