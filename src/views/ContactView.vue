<template>
  <MainLayout>
    <div class="contact-page">
      <!-- Hero Section -->
      <section class="hero-section">
        <h1 class="page-title">Contact Us</h1>
        <p class="hero-subtitle">We'd love to hear from you</p>
      </section>

      <!-- Main Content -->
      <div class="contact-wrapper">
        <!-- Contact Form -->
        <div class="form-section">
          <h2 class="section-title">Send us a Message</h2>
          <form @submit.prevent="handleSubmit" class="contact-form">
            <!-- Name -->
            <div class="form-group">
              <Input
                v-model="form.name"
                type="text"
                label="Full Name"
                placeholder="John Doe"
                required
              />
            </div>

            <!-- Email -->
            <div class="form-group">
              <Input
                v-model="form.email"
                type="email"
                label="Email Address"
                placeholder="john@example.com"
                required
              />
            </div>

            <!-- Phone -->
            <div class="form-group">
              <Input
                v-model="form.phone"
                type="tel"
                label="Phone Number"
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <!-- Subject -->
            <div class="form-group">
              <label class="form-label">Subject</label>
              <select v-model="form.subject" class="form-select" required>
                <option value="">Select a subject</option>
                <option value="support">Technical Support</option>
                <option value="sales">Sales Inquiry</option>
                <option value="feedback">Feedback</option>
                <option value="other">Other</option>
              </select>
            </div>

            <!-- Message -->
            <div class="form-group">
              <label class="form-label">Message</label>
              <textarea
                v-model="form.message"
                class="form-textarea"
                placeholder="Tell us how we can help..."
                rows="5"
                required
              />
            </div>

            <!-- Newsletter Checkbox -->
            <div class="checkbox-group">
              <input
                v-model="form.newsletter"
                type="checkbox"
                id="newsletter"
              />
              <label for="newsletter" class="checkbox-label">
                Subscribe to our newsletter for updates and offers
              </label>
            </div>

            <!-- Submit Button -->
            <button type="submit" class="submit-btn" :disabled="formSubmitting">
              {{ formSubmitting ? 'Sending...' : 'Send Message' }} ✉️
            </button>

            <!-- Success Message -->
            <transition name="message-fade">
              <div v-if="formMessage" class="form-message" :class="messageType">
                {{ formMessage }}
              </div>
            </transition>
          </form>
        </div>

        <!-- Contact Info -->
        <div class="info-section">
          <h2 class="section-title">Get in Touch</h2>

          <!-- Info Cards -->
          <div class="info-cards">
            <!-- Email -->
            <div class="info-card">
              <p class="info-icon">📧</p>
              <h3>Email</h3>
              <a href="mailto:support@itshop.com" class="info-link">
                support@itshop.com
              </a>
            </div>

            <!-- Phone -->
            <div class="info-card">
              <p class="info-icon">📞</p>
              <h3>Phone</h3>
              <a href="tel:+18008008000" class="info-link">
                1-800-800-8000
              </a>
            </div>

            <!-- Address -->
            <div class="info-card">
              <p class="info-icon">📍</p>
              <h3>Address</h3>
              <p class="info-text">
                123 Tech Street<br>
                San Francisco, CA 94105<br>
                United States
              </p>
            </div>

            <!-- Hours -->
            <div class="info-card">
              <p class="info-icon">🕐</p>
              <h3>Business Hours</h3>
              <p class="info-text">
                Mon - Fri: 9:00 AM - 6:00 PM<br>
                Sat - Sun: 10:00 AM - 4:00 PM<br>
                EST
              </p>
            </div>
          </div>

          <!-- Social Links -->
          <div class="social-section">
            <h3 class="social-title">Follow Us</h3>
            <div class="social-links">
              <a href="#" class="social-link facebook">f</a>
              <a href="#" class="social-link twitter">𝕏</a>
              <a href="#" class="social-link instagram">📷</a>
              <a href="#" class="social-link linkedin">in</a>
            </div>
          </div>

          <!-- FAQ Link -->
          <div class="faq-section">
            <h3>Need Quick Answers?</h3>
            <p>Check out our FAQ section for common questions and answers.</p>
            <a href="#" class="faq-link">Visit FAQ →</a>
          </div>
        </div>
      </div>

      <!-- FAQ Section -->
      <section class="faq-main-section">
        <h2 class="section-title">Frequently Asked Questions</h2>
        <div class="faq-list">
          <div v-for="(faq, index) in faqs" :key="index" class="faq-item">
            <button 
              class="faq-question"
              @click="toggleFaq(index)"
            >
              <span>{{ faq.q }}</span>
              <span class="faq-icon">{{ expandedFaq === index ? '−' : '+' }}</span>
            </button>
            <transition name="faq-expand">
              <div v-if="expandedFaq === index" class="faq-answer">
                {{ faq.a }}
              </div>
            </transition>
          </div>
        </div>
      </section>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref } from 'vue'
import MainLayout from '@/layouts/MainLayout.vue'
import Input from '@/components/ui/Input.vue'

const form = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  newsletter: false
})

const formSubmitting = ref(false)
const formMessage = ref('')
const messageType = ref('')
const expandedFaq = ref(null)

const faqs = [
  {
    q: 'What is your return policy?',
    a: 'We offer a 30-day money-back guarantee on all products. If you\'re not satisfied, simply contact us for a return label and refund instructions.'
  },
  {
    q: 'How long does shipping take?',
    a: 'Most orders ship within 1-2 business days. Standard shipping takes 5-7 business days. Express shipping is available for faster delivery.'
  },
  {
    q: 'Do you offer warranty on products?',
    a: 'All products come with manufacturer warranty. Extended warranty options are available at checkout for select items.'
  },
  {
    q: 'Can I track my order?',
    a: 'Yes! You\'ll receive a tracking number via email once your order ships. You can track it anytime from your account dashboard.'
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit cards, PayPal, Apple Pay, and Google Pay. All transactions are encrypted for security.'
  }
]

const handleSubmit = async () => {
  formSubmitting.value = true
  formMessage.value = ''

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Success
    formMessage.value = 'Thank you for your message! We\'ll get back to you soon.'
    messageType.value = 'success'

    // Reset form
    form.value = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      newsletter: false
    }

    // Clear message after 5 seconds
    setTimeout(() => {
      formMessage.value = ''
    }, 5000)
  } catch (error) {
    formMessage.value = 'Error sending message. Please try again.'
    messageType.value = 'error'
  } finally {
    formSubmitting.value = false
  }
}

const toggleFaq = (index) => {
  expandedFaq.value = expandedFaq.value === index ? null : index
}
</script>

<style scoped>
.contact-page {
  padding: var(--spacing-2xl) 0;
}

/* Hero Section */
.hero-section {
  text-align: center;
  margin-bottom: var(--spacing-3xl);
  padding: var(--spacing-3xl) 0;
}

.page-title {
  margin: 0 0 var(--spacing-md) 0;
  font-size: var(--text-5xl);
  font-weight: var(--font-bold);
  background: linear-gradient(135deg, var(--primary-blue) 0%, var(--accent-cyan) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  margin: 0;
  font-size: var(--text-xl);
  color: var(--neutral-400);
}

/* Contact Wrapper */
.contact-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-2xl);
  margin-bottom: var(--spacing-3xl);
}

/* Form Section */
.form-section,
.info-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.section-title {
  margin: 0;
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

/* Contact Form */
.contact-form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.form-label {
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  color: var(--neutral-300);
}

.form-select,
.form-textarea {
  padding: var(--spacing-md);
  background: var(--neutral-900);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-md);
  color: var(--neutral-100);
  font-size: var(--text-sm);
  transition: all var(--transition-fast);
}

.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--primary-blue);
  box-shadow: 0 0 10px rgba(59, 130, 246, 0.2);
}

.form-textarea {
  font-family: inherit;
  resize: vertical;
}

/* Checkbox */
.checkbox-group {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.checkbox-group input {
  cursor: pointer;
  accent-color: var(--primary-blue);
}

.checkbox-label {
  font-size: var(--text-sm);
  color: var(--neutral-300);
  cursor: pointer;
}

/* Submit Button */
.submit-btn {
  padding: var(--spacing-lg);
  background: var(--primary-blue);
  color: white;
  border: none;
  border-radius: var(--radius-lg);
  font-weight: var(--font-bold);
  font-size: var(--text-base);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.submit-btn:hover:not(:disabled) {
  background: var(--primary-blue-light);
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Form Message */
.form-message {
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  text-align: center;
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
}

.form-message.success {
  background: rgba(34, 197, 94, 0.2);
  color: #22c55e;
  border: 1px solid rgba(34, 197, 94, 0.3);
}

.form-message.error {
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.3);
}

/* Info Cards */
.info-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-lg);
}

.info-card {
  padding: var(--spacing-lg);
  background: var(--neutral-800);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
  text-align: center;
  transition: all var(--transition-fast);
}

.info-card:hover {
  border-color: var(--primary-blue);
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.1);
  transform: translateY(-4px);
}

.info-icon {
  margin: 0;
  font-size: 2.5rem;
}

.info-card h3 {
  margin: var(--spacing-md) 0;
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.info-link {
  color: var(--primary-blue);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.info-link:hover {
  color: var(--primary-blue-light);
}

.info-text {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--neutral-300);
  line-height: var(--line-height-normal);
}

/* Social Section */
.social-section {
  padding: var(--spacing-lg);
  background: var(--neutral-800);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
  text-align: center;
}

.social-title {
  margin: 0 0 var(--spacing-md) 0;
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.social-links {
  display: flex;
  justify-content: center;
  gap: var(--spacing-md);
}

.social-link {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--neutral-700);
  color: var(--neutral-300);
  text-decoration: none;
  font-weight: var(--font-bold);
  transition: all var(--transition-fast);
}

.social-link:hover {
  background: var(--primary-blue);
  color: white;
  transform: scale(1.1);
}

/* FAQ Section */
.faq-section {
  padding: var(--spacing-lg);
  background: var(--neutral-800);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
}

.faq-main-section {
  margin-top: var(--spacing-3xl);
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
}

.faq-item {
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.faq-question {
  width: 100%;
  padding: var(--spacing-lg);
  background: var(--neutral-800);
  border: none;
  color: var(--neutral-100);
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all var(--transition-fast);
}

.faq-question:hover {
  background: var(--neutral-700);
}

.faq-icon {
  font-size: var(--text-lg);
  color: var(--primary-blue);
}

.faq-answer {
  padding: var(--spacing-lg);
  background: rgba(59, 130, 246, 0.05);
  border-top: 1px solid var(--neutral-700);
  color: var(--neutral-300);
  line-height: var(--line-height-normal);
}

/* Animations */
.message-fade-enter-active,
.message-fade-leave-active {
  transition: all var(--transition-fast);
}

.message-fade-enter-from,
.message-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.faq-expand-enter-active,
.faq-expand-leave-active {
  transition: all var(--transition-fast);
}

.faq-expand-enter-from,
.faq-expand-leave-to {
  opacity: 0;
  height: 0;
}

/* Responsive */
@media (max-width: 1024px) {
  .contact-wrapper {
    grid-template-columns: 1fr;
  }

  .info-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: var(--text-3xl);
  }

  .info-cards {
    grid-template-columns: 1fr;
  }
}
</style>
