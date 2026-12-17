
import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import './AdminDashboard.css'

function AdminDashboard() {
  const [orders, setOrders] = useState([])
  const [expandedOrders, setExpandedOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [paymentFilter, setPaymentFilter] = useState('All')

  useEffect(() => {
    async function loadOrders() {
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        window.location.href = '/admin-login'
        return
      }

      const { data: isAdmin, error: adminError } = await supabase
        .rpc('is_admin')

      if (adminError || !isAdmin) {
        await supabase.auth.signOut()
        window.location.href = '/admin-login'
        return
      }

      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        setError(error.message)
      } else {
        setOrders(data || [])
      }

      setLoading(false)
    }

    loadOrders()
  }, [])

  async function updateOrder(id, field, value) {
    const { error } = await supabase
      .from('orders')
      .update({ [field]: value })
      .eq('id', id)

    if (error) {
      alert('Update failed: ' + error.message)
      return
    }

    setOrders(previous =>
      previous.map(order =>
        order.id === id ? { ...order, [field]: value } : order
      )
    )
  }

  async function logout() {
    await supabase.auth.signOut()
    window.location.href = '/admin-login'
  }

  if (loading) return <main className="admin-dashboard">Loading dashboard...</main>
  if (error) return <main className="admin-dashboard admin-error">Dashboard error: {error}</main>

  const pending = orders.filter(order => order.status === 'Pending').length
  const completed = orders.filter(order => order.status === 'Completed').length
  const filteredOrders = orders.filter(order => {
  const search = searchTerm.toLowerCase()

  const matchesSearch =
    (order.customer_name || '').toLowerCase().includes(search) ||
    (order.email || '').toLowerCase().includes(search) ||
    (order.ign || '').toLowerCase().includes(search)

  const matchesStatus =
    statusFilter === 'All' || order.status === statusFilter

  const matchesPayment =
    paymentFilter === 'All' || order.payment_status === paymentFilter

  return matchesSearch && matchesStatus && matchesPayment
})

  return (
    <main className="admin-dashboard">
      <header className="admin-header">
        <div className="admin-logo">
          RIFT <span>ASCEND</span>
        </div>
        <button onClick={logout}>SIGN OUT</button>
      </header>

      <p className="admin-title">ADMINISTRATION PORTAL</p>
      <h2>Dashboard Overview</h2>

      <section className="admin-stats">
        <div className="admin-stat-card">
          <p>Total Orders</p>
          <h3>{orders.length}</h3>
        </div>

        <div className="admin-stat-card">
          <p>Pending Orders</p>
          <h3>{pending}</h3>
        </div>

        <div className="admin-stat-card">
          <p>Completed Orders</p>
          <h3>{completed}</h3>
        </div>
      </section>

      <p className="admin-title">ORDER MANAGEMENT</p>
<h2>Customer Orders</h2>

<div className="admin-search">
  <input
    type="text"
    placeholder="Search by customer name, email, or player ID..."
    value={searchTerm}
    onChange={e => setSearchTerm(e.target.value)}
  />
</div>
<div className="admin-search">
  <select
    value={statusFilter}
    onChange={e => setStatusFilter(e.target.value)}
  >
    <option value="All">All Order Statuses</option>
    <option value="Pending">Pending</option>
    <option value="Confirmed">Confirmed</option>
    <option value="In Progress">In Progress</option>
    <option value="Completed">Completed</option>
    <option value="Cancelled">Cancelled</option>
  </select>
</div>
<div className="admin-search">
  <select
    value={paymentFilter}
    onChange={e => setPaymentFilter(e.target.value)}
  >
    <option value="All">All Payment Statuses</option>
    <option value="Pending">Pending</option>
    <option value="Paid">Paid</option>
    <option value="Refunded">Refunded</option>
  </select>
</div>

{filteredOrders.length === 0 ? 
<p className="admin-empty">
  {orders.length === 0
    ? 'No orders yet.'
    : 'No matching orders found.'}
</p>       : (
        <section className="admin-orders">

{filteredOrders.map(order => (
  <article className="admin-order-card" key={order.id}>
    <h3>{order.customer_name}</h3>
    <p className="admin-quoted-price">
  Quoted Price: {order.quoted_price !== null && order.quoted_price !== undefined
    ? `₱${Number(order.quoted_price).toLocaleString('en-PH')}`
    : 'Not set'}
</p>

    <button
      className="admin-details-button"
      onClick={() =>
        setExpandedOrders(previous =>
          previous.includes(order.id)
            ? previous.filter(id => id !== order.id)
            : [...previous, order.id]
        )
      }
    >
      {expandedOrders.includes(order.id)
        ? 'HIDE DETAILS'
        : 'VIEW DETAILS'}
    </button>

    {expandedOrders.includes(order.id) && (
      <div className="admin-order-details">
        <p>Email: {order.email}</p>
        <p>Player ID: {order.ign}</p>
        <p>Discord: {order.discord_username}</p>
        <p>Service: {order.package}</p>
        <p>Rank Mode: {order.rank_mode}</p>
        <p>Current Rank: {order.current_rank}</p>
        <p>Target Rank: {order.target_rank}</p>
        <p>Main Role: {order.main_role}</p>
        <p>Payment Method: {order.preferred_payment_method}</p>
        <p>Notes: {order.notes || 'None'}</p>

        <div className="admin-private-notes">
          <label>Private Admin Notes</label>
          <textarea
            defaultValue={order.admin_notes || ''}
            placeholder="Write private notes about this order..."
            rows="3"
          />
          <button
            onClick={e =>
              updateOrder(
                order.id,
                'admin_notes',
                e.currentTarget.previousElementSibling.value
              )
            }
          >
            SAVE ADMIN NOTES
          </button>
        </div>
<div className="admin-price-section">
  <label>Quoted Price (PHP)</label>

  <input
    type="number"
    min="0"
    step="0.01"
    defaultValue={order.quoted_price ?? ''}
    placeholder="Enter order price"
  />

  <button
    onClick={e => {
      const price = e.currentTarget.previousElementSibling.value

      updateOrder(
        order.id,
        'quoted_price',
        price === '' ? null : Number(price)
      )
    }}
  >
    SAVE PRICE
  </button>
</div>
        <label>Order Status</label>
        <select
          value={order.status}
          onChange={e =>
            updateOrder(order.id, 'status', e.target.value)
          }
        >
          {['Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'].map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>

        <label>Payment Status</label>
        <select
          value={order.payment_status}
          onChange={e =>
            updateOrder(order.id, 'payment_status', e.target.value)
          }
        >
          {['Pending', 'Paid', 'Refunded'].map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>
    )}
  </article>
))}


        </section>
      )}
    </main>
  )
}

export default AdminDashboard
