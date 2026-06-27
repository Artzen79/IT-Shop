<template>
  <footer class="layout-footer">
    <div class="footer-container">
      <!-- Section 1: About & Info -->
      <div class="footer-section company-info">
        <h3 class="footer-logo">🎮 IT SHOP</h3>
        <p class="company-description">
          Your trusted source for premium IT equipment, custom-built PCs, and high-performance gaming gear. Level up your setup today.
        </p>
        <div class="contact-details">
          <p>📍 123 Tech Street, Silicon Valley</p>
          <p>📞 +66 2 123 4567</p>
          <p>📧 support@itshop.com</p>
        </div>
      </div>

      <!-- Section 2: Quick Links -->
      <div class="footer-section">
        <h3>Quick Links</h3>
        <ul class="footer-links">
          <li><router-link to="/">Home</router-link></li>
          <li><router-link to="/products">All Products</router-link></li>
          <li><router-link to="/about">About Us</router-link></li>
          <li><router-link to="/contact">Contact Support</router-link></li>
        </ul>
      </div>

      <!-- Section 3: Categories Links -->
      <div class="footer-section">
        <h3>Categories</h3>
        <ul class="footer-links">
          <li><router-link to="/products?category=1">CPUs & Processors</router-link></li>
          <li><router-link to="/products?category=2">Graphics Cards</router-link></li>
          <li><router-link to="/products?category=5">SSD Storage</router-link></li>
          <li><router-link to="/products?category=9">Gaming Peripherals</router-link></li>
        </ul>
      </div>

      <!-- Section 4: Newsletter & Socials -->
      <div class="footer-section newsletter-social">
        <h3>Newsletter</h3>
        <p>Subscribe to receive notifications about flash sales and new releases.</p>
        <form class="newsletter-form" @submit.prevent="handleSubscribe">
          <input 
            type="email" 
            placeholder="Enter your email" 
            class="newsletter-input" 
            required 
          />
          <button type="submit" class="newsletter-btn">Join</button>
        </form>
        <div class="social-wrapper">
          <h3>Follow Us</h3>
          <div class="social-links">
            <a href="#" class="social-icon" aria-label="Facebook">🔵</a>
            <a href="#" class="social-icon" aria-label="Twitter">🟢</a>
            <a href="#" class="social-icon" aria-label="Instagram">🟣</a>
            <a href="#" class="social-icon" aria-label="YouTube">🔴</a>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Footer Bottom -->
    <div class="footer-bottom">
      <div class="bottom-container">
        <p>&copy; 2026 IT SHOP. All rights reserved.</p>
        <div class="bottom-links">
          <a href="#">Privacy Policy</a>
          <span class="divider">|</span>
          <a href="#">Terms & Conditions</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const handleSubscribe = () => {
  alert('Thank you for subscribing to IT Shop Newsletter!')
}
</script>

<style scoped>
.layout-footer {
  background: linear-gradient(180deg, var(--primary-darker) 0%, #080d1a 100%);
  border-top: 1px solid rgba(59, 130, 246, 0.2);
  color: var(--neutral-300);
  margin-top: var(--spacing-3xl);
  font-size: 0.95rem;
}

.footer-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--spacing-3xl) var(--spacing-xl);
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 2fr;
  gap: var(--spacing-2xl);
  box-sizing: border-box;
}

.footer-section h3 {
  color: var(--primary-blue-light);
  margin: 0 0 var(--spacing-lg) 0;
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
}

.footer-logo {
  font-size: 1.5rem !important;
  color: white !important;
  text-shadow: 0 0 10px rgba(59, 130, 246, 0.4);
}

.company-description {
  color: var(--neutral-400);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--spacing-md);
}

.contact-details p {
  color: var(--neutral-400);
  margin-bottom: var(--spacing-xs);
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: var(--spacing-md);
}

.footer-links a {
  color: var(--neutral-400);
  text-decoration: none;
  transition: all var(--transition-fast);
  display: inline-block;
}

.footer-links a:hover {
  color: var(--primary-blue-light);
  transform: translateX(5px);
}

.newsletter-social p {
  color: var(--neutral-400);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--spacing-md);
}

.newsletter-form {
  display: flex;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-lg);
}

.newsletter-input {
  flex: 1;
  background: rgba(15, 23, 42, 0.6);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-md);
  padding: var(--spacing-sm) var(--spacing-md);
  color: white;
  outline: none;
  font-size: var(--text-sm);
  transition: border-color var(--transition-fast);
}

.newsletter-input:focus {
  border-color: var(--primary-blue);
}

.newsletter-btn {
  background: var(--primary-blue);
  color: white;
  border: none;
  padding: var(--spacing-sm) var(--spacing-lg);
  border-radius: var(--radius-md);
  cursor: pointer;
  font-weight: var(--font-semibold);
  transition: background var(--transition-fast);
}

.newsletter-btn:hover {
  background: var(--primary-blue-light);
}

.social-wrapper {
  margin-top: var(--spacing-lg);
}

.social-wrapper h3 {
  margin-bottom: var(--spacing-sm);
  font-size: 1rem;
}

.social-links {
  display: flex;
  gap: var(--spacing-md);
}

.social-icon {
  font-size: 1.5rem;
  text-decoration: none;
  transition: transform var(--transition-fast);
}

.social-icon:hover {
  transform: translateY(-3px) scale(1.1);
}

/* Footer Bottom */
.footer-bottom {
  border-top: 1px solid rgba(59, 130, 246, 0.1);
  background: rgba(8, 13, 26, 0.5);
  padding: var(--spacing-lg) 0;
  color: var(--neutral-500);
  font-size: var(--text-sm);
}

.bottom-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-xl);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-md);
  box-sizing: border-box;
}

.bottom-links {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.bottom-links a {
  color: var(--neutral-500);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.bottom-links a:hover {
  color: var(--neutral-300);
}

.divider {
  color: var(--neutral-700);
}

/* Responsive */
@media (max-width: 1024px) {
  .footer-container {
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-xl);
  }
}

@media (max-width: 600px) {
  .footer-container {
    grid-template-columns: 1fr;
    gap: var(--spacing-xl);
  }
  
  .bottom-container {
    flex-direction: column;
    text-align: center;
  }
}
</style>
