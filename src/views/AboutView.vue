<template>
  <MainLayout>
    <div class="about-page">
      <!-- Hero Section -->
      <section class="hero-section">
        <h1 class="page-title">About IT Shop</h1>
        <p class="hero-subtitle">Your trusted source for premium IT products</p>
      </section>

      <!-- Main Content -->
      <div class="about-content">
        <!-- Story Section -->
        <section class="about-section">
          <div class="section-content">
            <h2 class="section-title">Our Story</h2>
            <p>
              ITShop was founded in 2020 with a simple mission: to provide IT enthusiasts and professionals 
              with access to premium computer hardware and components at competitive prices. What started as 
              a small online store has grown into a trusted platform serving thousands of customers worldwide.
            </p>
            <p>
              We believe that technology should be accessible to everyone. Whether you're building your first 
              gaming PC or upgrading your workstation, we're here to help you find exactly what you need.
            </p>
          </div>
          <div class="section-image">
            <div class="placeholder">💻</div>
          </div>
        </section>

        <!-- Mission Section -->
        <section class="about-section reverse">
          <div class="section-image">
            <div class="placeholder">🎯</div>
          </div>
          <div class="section-content">
            <h2 class="section-title">Our Mission</h2>
            <p>
              To empower individuals and businesses by providing high-quality IT products, expert advice, 
              and exceptional customer service. We strive to be the most reliable and customer-centric 
              technology retailer in the industry.
            </p>
            <ul class="mission-points">
              <li>Quality Products: Curated selection of premium brands</li>
              <li>Expert Support: Knowledgeable team ready to help</li>
              <li>Fast Delivery: Quick and reliable shipping</li>
              <li>Customer First: Your satisfaction is our priority</li>
            </ul>
          </div>
        </section>

        <!-- Values Section -->
        <section class="values-section">
          <h2 class="section-title">Our Values</h2>
          <div class="values-grid">
            <div class="value-card">
              <p class="value-icon">✓</p>
              <h3>Integrity</h3>
              <p>Honest pricing and transparent business practices</p>
            </div>
            <div class="value-card">
              <p class="value-icon">🤝</p>
              <h3>Partnership</h3>
              <p>Building long-term relationships with customers</p>
            </div>
            <div class="value-card">
              <p class="value-icon">⚡</p>
              <h3>Innovation</h3>
              <p>Staying ahead with latest technology trends</p>
            </div>
            <div class="value-card">
              <p class="value-icon">🌍</p>
              <h3>Sustainability</h3>
              <p>Committed to environmentally responsible practices</p>
            </div>
          </div>
        </section>

        <!-- Team Section -->
        <section class="team-section">
          <h2 class="section-title">Our Team</h2>
          <p class="team-intro">
            We're a team of tech enthusiasts, developers, and customer service experts dedicated to providing 
            the best shopping experience.
          </p>
          <div class="team-grid">
            <div class="team-member" v-for="member in teamMembers" :key="member.id">
              <div class="member-avatar">{{ member.initial }}</div>
              <h4 class="member-name">{{ member.name }}</h4>
              <p class="member-role">{{ member.role }}</p>
            </div>
          </div>
        </section>

        <!-- Stats Section -->
        <section class="stats-section">
          <div class="stat-item">
            <p class="stat-number">50K+</p>
            <p class="stat-label">Happy Customers</p>
          </div>
          <div class="stat-item">
            <p class="stat-number">500+</p>
            <p class="stat-label">Products</p>
          </div>
          <div class="stat-item">
            <p class="stat-number">100+</p>
            <p class="stat-label">Brands</p>
          </div>
          <div class="stat-item">
            <p class="stat-number">24/7</p>
            <p class="stat-label">Support</p>
          </div>
        </section>
      </div>

      <!-- CTA Section -->
      <section class="cta-section">
        <h2>Ready to explore our products?</h2>
        <router-link to="/products" class="cta-btn">
          Shop Now →
        </router-link>
      </section>
    </div>
  </MainLayout>
</template>

<script setup>
import MainLayout from '@/layouts/MainLayout.vue'

const teamMembers = [
  { id: 1, name: 'Alex Johnson', role: 'Founder & CEO', initial: 'A' },
  { id: 2, name: 'Sarah Chen', role: 'Head of Operations', initial: 'S' },
  { id: 3, name: 'Mike Kumar', role: 'Tech Director', initial: 'M' },
  { id: 4, name: 'Emma Davis', role: 'Customer Success', initial: 'E' }
]
</script>

<style scoped>
.about-page {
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

/* About Content */
.about-content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3xl);
}

/* About Section */
.about-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-2xl);
  align-items: center;
  animation: slideInUp 0.5s ease-out;
}

.about-section.reverse {
  direction: rtl;
}

.about-section.reverse > * {
  direction: ltr;
}

.section-content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.section-title {
  margin: 0;
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.section-content p {
  margin: 0;
  font-size: var(--text-base);
  color: var(--neutral-300);
  line-height: var(--line-height-normal);
}

.mission-points {
  margin: 0;
  padding-left: var(--spacing-lg);
  list-style: none;
}

.mission-points li {
  padding: var(--spacing-sm) 0;
  padding-left: var(--spacing-lg);
  position: relative;
  color: var(--neutral-300);
}

.mission-points li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--success);
  font-weight: var(--font-bold);
}

/* Section Image */
.section-image {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 400px;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%);
  border: 2px dashed var(--neutral-700);
  border-radius: var(--radius-xl);
}

.placeholder {
  font-size: 5rem;
}

/* Values Section */
.values-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2xl);
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-lg);
}

.value-card {
  padding: var(--spacing-2xl);
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
  text-align: center;
  transition: all var(--transition-fast);
}

.value-card:hover {
  border-color: var(--primary-blue);
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.2);
  transform: translateY(-4px);
}

.value-icon {
  margin: 0;
  font-size: 2.5rem;
}

.value-card h3 {
  margin: var(--spacing-md) 0;
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.value-card p {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--neutral-300);
}

/* Team Section */
.team-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2xl);
}

.team-intro {
  font-size: var(--text-base);
  color: var(--neutral-300);
  text-align: center;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-lg);
}

.team-member {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-xl);
  background: var(--neutral-800);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
  text-align: center;
  transition: all var(--transition-fast);
}

.team-member:hover {
  border-color: var(--primary-blue);
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.1);
}

.member-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, var(--primary-blue) 0%, var(--accent-cyan) 100%);
  border-radius: 50%;
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: white;
}

.member-name {
  margin: 0;
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.member-role {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--neutral-400);
}

/* Stats Section */
.stats-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-lg);
  padding: var(--spacing-2xl);
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-xl);
}

.stat-item {
  text-align: center;
  padding: var(--spacing-xl);
}

.stat-number {
  margin: 0;
  font-size: var(--text-4xl);
  font-weight: var(--font-bold);
  color: var(--primary-blue);
}

.stat-label {
  margin: var(--spacing-sm) 0 0 0;
  font-size: var(--text-sm);
  color: var(--neutral-400);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* CTA Section */
.cta-section {
  text-align: center;
  padding: var(--spacing-3xl);
  margin-top: var(--spacing-3xl);
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%);
  border: 2px solid var(--primary-blue);
  border-radius: var(--radius-xl);
}

.cta-section h2 {
  margin: 0 0 var(--spacing-xl) 0;
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.cta-btn {
  display: inline-block;
  padding: var(--spacing-md) var(--spacing-2xl);
  background: var(--primary-blue);
  color: white;
  border-radius: var(--radius-lg);
  text-decoration: none;
  font-weight: var(--font-bold);
  transition: all var(--transition-fast);
}

.cta-btn:hover {
  background: var(--primary-blue-light);
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
}

/* Animations */
@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 1024px) {
  .about-section,
  .about-section.reverse {
    grid-template-columns: 1fr;
    direction: ltr;
  }

  .section-image {
    height: 300px;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: var(--text-3xl);
  }

  .section-title {
    font-size: var(--text-2xl);
  }

  .cta-section {
    padding: var(--spacing-xl);
  }

  .values-grid,
  .team-grid {
    grid-template-columns: 1fr;
  }
}
</style>
