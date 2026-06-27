<template>
  <div class="product-rating">
    <!-- Overall Rating -->
    <div class="overall-rating">
      <div class="rating-score">
        <span class="score-value">{{ overallRating }}</span>
        <span class="score-max">/5</span>
      </div>

      <div class="rating-stars">
        <span 
          v-for="i in 5" 
          :key="i"
          class="star"
          :class="{ filled: i <= Math.round(overallRating) }"
        >
          ⭐
        </span>
      </div>

      <p class="review-count">{{ totalReviews }} Reviews</p>
    </div>

    <!-- Rating Distribution -->
    <div class="rating-distribution">
      <h3 class="dist-title">Rating Distribution</h3>

      <div 
        v-for="rating in [5, 4, 3, 2, 1]"
        :key="rating"
        class="rating-bar"
      >
        <span class="bar-label">{{ rating }}⭐</span>
        <div class="bar-container">
          <div 
            class="bar-fill"
            :style="{ width: getRatingPercentage(rating) + '%' }"
          />
        </div>
        <span class="bar-count">{{ getRatingCount(rating) }}</span>
      </div>
    </div>

    <!-- Review Summary -->
    <div class="review-summary">
      <div class="summary-item positive">
        <span class="label">👍 Positive</span>
        <span class="percentage">{{ positivePercentage }}%</span>
      </div>
      <div class="summary-item neutral">
        <span class="label">➖ Neutral</span>
        <span class="percentage">{{ neutralPercentage }}%</span>
      </div>
      <div class="summary-item negative">
        <span class="label">👎 Negative</span>
        <span class="percentage">{{ negativePercentage }}%</span>
      </div>
    </div>

    <!-- Top Pros & Cons -->
    <div class="pros-cons">
      <div class="pros">
        <h4>✓ Pros</h4>
        <ul>
          <li v-for="pro in topPros" :key="pro">{{ pro }}</li>
        </ul>
      </div>

      <div class="cons">
        <h4>✕ Cons</h4>
        <ul>
          <li v-for="con in topCons" :key="con">{{ con }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const overallRating = computed(() => props.product.rating || 0)

// Mock review distribution
const ratingDistribution = {
  5: 45,
  4: 25,
  3: 15,
  2: 10,
  1: 5
}

const totalReviews = computed(() => {
  return Object.values(ratingDistribution).reduce((sum, count) => sum + count, 0)
})

const getRatingCount = (rating) => {
  return ratingDistribution[rating] || 0
}

const getRatingPercentage = (rating) => {
  if (totalReviews.value === 0) return 0
  return (getRatingCount(rating) / totalReviews.value) * 100
}

const positivePercentage = computed(() => {
  return Math.round(getRatingPercentage(5) + getRatingPercentage(4))
})

const neutralPercentage = computed(() => {
  return Math.round(getRatingPercentage(3))
})

const negativePercentage = computed(() => {
  return Math.round(getRatingPercentage(2) + getRatingPercentage(1))
})

// Mock pros and cons
const topPros = [
  'Excellent build quality',
  'Great performance',
  'Good value for money',
  'Fast delivery',
  'Responsive customer service'
]

const topCons = [
  'Slightly heavy packaging',
  'No RGB version',
  'Warranty terms could be better'
]
</script>

<style scoped>
.product-rating {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2xl);
}

/* Overall Rating */
.overall-rating {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-2xl);
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%);
  border: 2px solid var(--primary-blue);
  border-radius: var(--radius-xl);
}

.rating-score {
  display: flex;
  align-items: baseline;
  gap: var(--spacing-sm);
}

.score-value {
  font-size: var(--text-5xl);
  font-weight: var(--font-bold);
  color: var(--primary-blue);
}

.score-max {
  font-size: var(--text-lg);
  color: var(--neutral-400);
}

.rating-stars {
  display: flex;
  gap: var(--spacing-sm);
  font-size: var(--text-2xl);
}

.star {
  opacity: 0.3;
  transition: opacity var(--transition-fast);
}

.star.filled {
  opacity: 1;
}

.review-count {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--neutral-400);
}

/* Rating Distribution */
.rating-distribution {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  background: var(--neutral-800);
  border-radius: var(--radius-lg);
  border: 1px solid var(--neutral-700);
}

.dist-title {
  margin: 0 0 var(--spacing-md) 0;
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.rating-bar {
  display: grid;
  grid-template-columns: 40px 1fr 50px;
  align-items: center;
  gap: var(--spacing-md);
}

.bar-label {
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  color: var(--neutral-300);
  text-align: right;
}

.bar-container {
  width: 100%;
  height: 8px;
  background: var(--neutral-700);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--primary-blue) 0%, var(--accent-cyan) 100%);
  border-radius: var(--radius-full);
  transition: width var(--transition-base);
}

.bar-count {
  font-size: var(--text-sm);
  color: var(--neutral-400);
  text-align: left;
}

/* Review Summary */
.review-summary {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: var(--spacing-md);
}

.summary-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-lg);
  border-radius: var(--radius-lg);
  border: 1px solid var(--neutral-700);
}

.summary-item.positive {
  background: rgba(34, 197, 94, 0.1);
  border-color: rgba(34, 197, 94, 0.3);
}

.summary-item.neutral {
  background: rgba(59, 130, 246, 0.1);
  border-color: rgba(59, 130, 246, 0.3);
}

.summary-item.negative {
  background: rgba(239, 68, 68, 0.1);
  border-color: rgba(239, 68, 68, 0.3);
}

.summary-item .label {
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  color: var(--neutral-300);
}

.summary-item .percentage {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

/* Pros & Cons */
.pros-cons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-lg);
}

.pros,
.cons {
  padding: var(--spacing-lg);
  border-radius: var(--radius-lg);
  border: 1px solid var(--neutral-700);
}

.pros {
  background: rgba(34, 197, 94, 0.05);
  border-color: rgba(34, 197, 94, 0.2);
}

.cons {
  background: rgba(239, 68, 68, 0.05);
  border-color: rgba(239, 68, 68, 0.2);
}

.pros h4,
.cons h4 {
  margin: 0 0 var(--spacing-md) 0;
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.pros h4 {
  color: #22c55e;
}

.cons h4 {
  color: #ef4444;
}

.pros ul,
.cons ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.pros li,
.cons li {
  padding: var(--spacing-sm) 0;
  font-size: var(--text-sm);
  color: var(--neutral-300);
  padding-left: var(--spacing-md);
  position: relative;
}

.pros li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #22c55e;
  font-weight: var(--font-bold);
}

.cons li::before {
  content: '✕';
  position: absolute;
  left: 0;
  color: #ef4444;
  font-weight: var(--font-bold);
}

/* Responsive */
@media (max-width: 768px) {
  .pros-cons {
    grid-template-columns: 1fr;
  }

  .rating-bar {
    grid-template-columns: 30px 1fr 40px;
  }
}
</style>
