import { useState } from 'react'
import { supabase } from './supabase'
import './App.css'
import AdminLogin from './AdminLogin'
import AdminDashboard from './AdminDashboard'
import OrderTracking from './OrderTracking'

function App() {  
  const [orderSuccess, setOrderSuccess] = useState(false)
const [submittedOrderId, setSubmittedOrderId] = useState(null)
    const path = window.location.pathname

  if (path === '/admin-login') {
    return <AdminLogin />
  }

  if (path === '/admin') {
    return <AdminDashboard />
  }
  if (path === '/track-order') {
  return <OrderTracking />
}
  console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL)
  console.log('Supabase client:', supabase)
  return (
    <div className="website">
      <nav className="navbar">
        <h2>RIFT <span>ASCEND</span></h2>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-button" href="#services">GET STARTED</a>
      </nav>

      <main className="hero">
  <p className="eyebrow">LEAGUE OF LEGENDS: WILD RIFT</p>

  <h1>
    RISE ABOVE.<br />
    <span>ASCEND.</span>
  </h1>

  <p className="description">
    Your journey to the highest ranks starts here.
    Premium boosting and coaching for ambitious players.
  </p>

  <a className="gold-button" href="#services">
    EXPLORE SERVICES →
  </a>
</main>
         <section id="services" className="services">
        <p className="eyebrow">WHAT WE OFFER</p>
        <h2>CHOOSE YOUR <span>ASCENSION</span></h2>

        <div className="service-grid">
          <article className="service-card">
            <p>01 / BOOSTING</p>
            <h3>Rank Boosting</h3>
            <p>Climb from Iron to Sovereign with professional assistance.</p>
            <a href="#contact">Explore →</a>
          </article>

          <article className="service-card">
            <p>02 / LEGENDARY</p>
            <h3>Legendary Rank</h3>
            <p>Push your Legendary Rank journey, including Commander.</p>
            <a href="#contact">Explore →</a>
          </article>

          <article className="service-card">
            <p>03 / IMPROVEMENT</p>
            <h3>Coaching</h3>
            <p>Improve your gameplay through coaching and VOD reviews.</p>
            <a href="#contact">Explore →</a>
          </article>
        </div>
      </section>

<section id="about" className="about-section">
  <div className="about-content">
    <p className="eyebrow">WHO WE ARE</p>

    <h2>
      BUILT FOR THE <span>ASCENT.</span>
    </h2>

    <p className="about-description">
      RIFT ASCEND is built for players who refuse to settle.
      We provide dedicated Wild Rift services designed to help
      players reach their competitive goals.
    </p>

    <p className="about-description">
      From rank progression to personalized coaching and VOD
      reviews, our focus is on delivering a reliable and
      professional experience every step of the way.
    </p>

    <div className="about-features">
      <div className="about-feature">
        <h3>01</h3>
        <p>COMPETITIVE MINDSET</p>
      </div>

      <div className="about-feature">
        <h3>02</h3>
        <p>PLAYER DEVELOPMENT</p>
      </div>

      <div className="about-feature">
        <h3>03</h3>
        <p>DEDICATED SERVICE</p>
      </div>
    </div>

    <a href="#services" className="gold-button">
      EXPLORE OUR SERVICES →
    </a>
  </div>
</section>

<section id="order" className="order-section">
  <p className="eyebrow">START YOUR JOURNEY</p>
  <h2>PLACE YOUR <span>ORDER</span></h2>
  <p className="order-description">
    Choose your service and tell us about your Wild Rift goals.
  </p>{orderSuccess && (
  <div className="order-success">
    <div className="success-icon">✓</div>

    <p className="eyebrow">ORDER RECEIVED</p>

    <h2>YOUR JOURNEY <span>BEGINS.</span></h2>

    <p>
      Your order request has been submitted successfully.
      Our team will review your details and contact you.
    </p>

    <div className="order-reference">
      <span>YOUR ORDER ID</span>
      <h3>{submittedOrderId}</h3>
    </div>

    <a href="/track-order" className="contact-button">
      TRACK YOUR ORDER →
    </a>
  </div>
)}

  
    {!orderSuccess && (
  <form
    className="order-form"
    onSubmit={async (e) => {
      e.preventDefault()

    const form = e.currentTarget
    const formData = new FormData(e.currentTarget)

    const order = {
      customer_name: formData.get('customer_name'),
      email: formData.get('email'),
      ign: formData.get('ign'),
      discord_username: formData.get('Discord_username'),
      rank_mode: formData.get('rank_mode'),
      current_rank: formData.get('current_rank'),
      target_rank: formData.get('target_rank'),
      main_role: formData.get('Main_role'),
      package: formData.get('package'),
      preferred_payment_method: formData.get('preferred_payment_method'),
      notes: formData.get('additional_info'),
      status: 'Pending',
      payment_status: 'Pending'
    }


const { data, error } = await supabase
  .rpc('submit_order', {
    p_order: order
  })
  console.log('Order ID response:', data)
console.log('Response type:', typeof data)

if (error) {
  console.error('Order submission error:', JSON.stringify(error, null, 2))
  alert('Unable to submit your order. Please try again.')
  return
}

setSubmittedOrderId(data)
setOrderSuccess(true)

form.reset()
    }}
  >
  
     <div className="form-group">
      <label>Full Name</label>
      <input
  type="text"
  name="customer_name"
  placeholder="Enter your name"
  required
/>
      
    </div>

    <div className="form-group">
     <label>Email Address</label>
<input
  type="email"
  name="email"
  placeholder="Enter your email"
  required
/> </div>
   <div className="form-group">
  <label>Wild Rift Player ID</label>
  <input
    type="text"
    name="ign"
    placeholder="Enter your player ID"
    required
  />
</div>

<div className="form-group">
  <label>Discord Username</label>
  <input
    type="text"
    name="Discord_username"
    placeholder="Enter your Discord username"
    required
  />
</div>

   <div className="form-group">
  <label>Select Service</label>
  <select name="package" required defaultValue="">
    <option value="" disabled>Select a service</option>
    <option value="rank">Rank Boosting</option>
    <option value="legendary">Legendary Rank Boosting</option>
    <option value="coaching">Coaching</option>
    <option value="vod">VOD Review</option>
  </select>
</div>

<div className="form-group">
  <label>Rank Mode</label>
  <select name="rank_mode" required defaultValue="">
    <option value="" disabled>Select rank mode</option>
    <option value="Standard Ranked">Standard Ranked</option>
    <option value="Legendary Ranked">Legendary Ranked</option>
  </select>
</div>
    <div className="form-row">
      <div className="form-group">
        <label>Current Rank</label>
        <select name="current_rank" required defaultValue="">
          <option value="" disabled>Current rank</option>
          {['Iron', 'Bronze', 'Silver', 'Gold', 'Platinum',
            'Emerald', 'Diamond', 'Master', 'Grandmaster',
            'Challenger', 'Sovereign'].map(rank => (
            <option key={rank}>{rank}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Desired Rank</label>
        <select name="target_rank" required defaultValue="">
          <option value="" disabled>Desired rank</option>
          {['Bronze', 'Silver', 'Gold', 'Platinum',
            'Emerald', 'Diamond', 'Master', 'Grandmaster',
            'Challenger', 'Sovereign'].map(rank => (
            <option key={rank}>{rank}</option>
          ))}
        </select>
      </div>
    </div>
<div className="form-group">
  <label>Main Role</label>
  <select name="Main_role" required defaultValue="">
    <option value="" disabled>Select your main role</option>
    <option value="Baron Lane">Baron Lane</option>
    <option value="Jungle">Jungle</option>
    <option value="Mid Lane">Mid Lane</option>
    <option value="Dragon Lane">Dragon Lane</option>
    <option value="Support">Support</option>
  </select>
</div>
   <div className="form-group">
  <label>Payment Method</label>
  <select name="preferred_payment_method" required defaultValue="">
    <option value="" disabled>Select payment method</option>
    <option value="GCash">GCash</option>
    <option value="PayPal">PayPal</option>
    <option value="Bank transfer">Bank Transfer</option>
    <option value="Crypto">Cryptocurrency</option>
  </select>
</div>

    <div className="form-group">
      <label>Additional Information</label>
<textarea
  name="additional_info"
  placeholder="Tell us more about your order"
></textarea>
    </div>

    <button type="submit" className="gold-button order-submit">
      SUBMIT ORDER REQUEST →
    </button>

    <p className="form-note">
      No payment is collected through this form.
      Never share your account password.
    </p>
   </form>
)}
</section>


<section className="trust-section">
  <p className="eyebrow">THE RIFT ASCEND STANDARD</p>
  <h2>WHY CHOOSE <span>RIFT ASCEND?</span></h2>

  <p className="trust-description">
    A dedicated service built around competitive experience,
    player development, and customer satisfaction.
  </p>

  <div className="trust-grid">
    <div className="trust-card">
      <h3>01</h3>
      <h4>COMPETITIVE EXPERIENCE</h4>
      <p>
        Learn from experienced Wild Rift competitive play
        and game knowledge.
      </p>
    </div>

    <div className="trust-card">
      <h3>02</h3>
      <h4>PERSONALIZED COACHING</h4>
      <p>
        Get guidance tailored to your gameplay,
        role, and improvement goals.
      </p>
    </div>

    <div className="trust-card">
      <h3>03</h3>
      <h4>DEDICATED SUPPORT</h4>
      <p>
        Get direct communication and assistance
        throughout your service experience.
      </p>
    </div>
  </div>
</section>

<section className="testimonials-section">
  <p className="eyebrow">PLAYER FEEDBACK</p>
  <h2>WHAT PLAYERS <span>SAY.</span></h2>

  <p className="testimonials-description">
    Every player's journey matters. Here's what our
    customers have to say about their experience.
  </p>

  <div className="testimonials-grid">
    <div className="testimonial-card">
      <div className="testimonial-stars">★★★★★</div>
      <p>
        "The coaching experience helped me understand
        my mistakes and improve my decision-making."
      </p>
      <h3>Customer Name</h3>
      <span>Coaching Client</span>
    </div>

    <div className="testimonial-card">
      <div className="testimonial-stars">★★★★★</div>
      <p>
        "Professional communication and a smooth
        experience from start to finish."
      </p>
      <h3>Customer Name</h3>
      <span>Service Client</span>
    </div>

    <div className="testimonial-card">
      <div className="testimonial-stars">★★★★★</div>
      <p>
        "The guidance was helpful and the overall
        experience was straightforward."
      </p>
      <h3>Customer Name</h3>
      <span>Coaching Client</span>
    </div>
  </div>

  <p className="testimonial-note">
    Sample testimonials — replace with genuine customer feedback.
  </p>
</section>

<section className="faq-section">
  <p className="eyebrow">NEED SOME ANSWERS?</p>
  <h2>FREQUENTLY ASKED <span>QUESTIONS.</span></h2>

  <p className="faq-description">
    Everything you need to know before choosing RIFT ASCEND.
  </p>

  <div className="faq-container">

    <details className="faq-item">
      <summary>How do I place an order?</summary>
      <p>
        Choose your preferred service, complete the order form,
        and submit your request. Our team will review your details
        and contact you about the next steps.
      </p>
    </details>

    <details className="faq-item">
      <summary>What payment methods do you accept?</summary>
      <p>
        We support GCash, PayPal, bank transfer, and cryptocurrency.
        Payment instructions will be provided during order confirmation.
      </p>
    </details>

    <details className="faq-item">
      <summary>How long does a service take?</summary>
      <p>
        Completion time depends on the selected service and
        your order requirements. We'll provide an estimated
        timeframe when confirming your order.
      </p>
    </details>

    <details className="faq-item">
      <summary>How can I track my order?</summary>
      <p>
        Use the Track My Order feature on our website
        to check your order status.
      </p>
    </details>

    <details className="faq-item">
      <summary>How can I contact RIFT ASCEND?</summary>
      <p>
        You can contact us through our Discord account
        or email using the Contact section below.
      </p>
    </details>

  </div>
</section>

<section id="contact" className="contact-section">
  <p className="eyebrow">GET IN TOUCH</p>
  <h2>LET'S <span>CONNECT.</span></h2>

  <p className="contact-description">
    Have questions about our services or need assistance?
    Reach out to RIFT ASCEND. We're ready to help.
  </p>

  <div className="contact-links">
    <a href="mailto:YOUR_EMAIL_HERE" className="contact-button">
      EMAIL US →
    </a>

    <a
      href="https://discord.com/users/1043432021420163102"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-button discord-button"
    >
      CONTACT ON DISCORD →
    </a>
  </div>
</section>


<footer>
  <h2>RIFT <span>ASCEND</span></h2>
  <p>YOUR NEXT RANK STARTS HERE.</p>
  <p>© 2026 Rift Ascend. All rights reserved.</p>
</footer>

      <footer id="contact">
        <h2>RIFT <span>ASCEND</span></h2>
        <p>YOUR NEXT RANK STARTS HERE.</p>
        <p>© 2026 Rift Ascend. All rights reserved.</p>
      </footer>
          </div>
  )
}

export default App