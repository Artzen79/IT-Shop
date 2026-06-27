<template>
  <div class="product-review">
    <div class="review-header">
      <h2 class="review-title">Customer Reviews</h2>
      <button v-if="showWriteReview" class="write-review-btn">
        ✏️ Write a Review
      </button>
    </div>

    <!-- Filter & Sort -->
    <div class="review-controls">
      <div class="filter-group">
        <label>Filter by rating:</label>
        <select v-model="selectedRating" class="filter-select">
          <option value="">All ratings</option>
          <option value="5">5 Stars</option>
          <option value="4">4 Stars</option>
          <option value="3">3 Stars</option>
          <option value="2">2 Stars</option>
          <option value="1">1 Star</option>
        </select>
      </div>

      <div class="sort-group">
        <label>Sort by:</label>
        <select v-model="sortBy" class="sort-select">
          <option value="recent">Most Recent</option>
          <option value="helpful">Most Helpful</option>
          <option value="highest">Highest Rating</option>
          <option value="lowest">Lowest Rating</option>
        </select>
      </div>
    </div>

    <!-- Reviews List -->
    <div class="reviews-list">
      <div 
        v-for="review in filteredReviews" 
        :key="review.id"
        class="review-item"
      >
        <!-- Review Header -->
        <div class="review-header-content">
          <div class="reviewer-info">
            <div class="reviewer-avatar">{{ review.author.charAt(0) }}</div>
            <div class="reviewer-details">
              <p class="reviewer-name">{{ review.author }}</p>
              <p class="review-date">{{ formatDate(review.date) }}</p>
            </div>
          </div>
          <span v-if="review.verified" class="verified-badge">✓ Verified Purchase</span>
        </div>

        <!-- Rating Stars -->
        <div class="review-rating">
          <span 
            v-for="i in 5"
            :key="i"
            class="star"
            :class="{ filled: i <= review.rating }"
          >
            ⭐
          </span>
          <span class="rating-text">{{ review.rating }} out of 5 stars</span>
        </div>

        <!-- Review Title & Content -->
        <div class="review-content">
          <h4 class="review-summary">{{ review.title }}</h4>
          <p class="review-text">{{ review.comment }}</p>
        </div>

        <!-- Review Helpful -->
        <div class="review-helpful">
          <button class="helpful-btn" @click="markHelpful(review.id)">
            👍 Helpful ({{ review.helpful }})
          </button>
          <button class="unhelpful-btn" @click="markUnhelpful(review.id)">
            👎 Not Helpful ({{ review.unhelpful }})
          </button>
        </div>

        <!-- Divider -->
        <div class="review-divider" />
      </div>
    </div>

    <!-- No Reviews -->
    <div v-if="filteredReviews.length === 0" class="no-reviews">
      <p>No reviews found for this filter.</p>
    </div>

    <!-- Load More -->
    <div v-if="hasMore" class="load-more">
      <button class="load-more-btn" @click="loadMore">
        Load More Reviews ↓
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  productId: {
    type: Number,
    required: true
  },
  showWriteReview: {
    type: Boolean,
    default: true
  }
})

// Mock reviews data
const allReviews = ref([
  {
    id: 1,
    author: 'John Doe',
    rating: 5,
    title: 'Excellent product!',
    comment: 'Outstanding performance and build quality. Delivered as described. Highly recommend!',
    date: new Date('2024-06-20'),
    verified: true,
    helpful: 24,
    unhelpful: 2
  },
  {
    id: 2,
    author: 'Jane Smith',
    rating: 4,
    title: 'Great value for money',
    comment: 'Good product overall. Works perfectly. Only minor issue with packaging, but product itself is great.',
    date: new Date('2024-06-15'),
    verified: true,
    helpful: 18,
    unhelpful: 1
  },
  {
    id: 3,
    author: 'Mike Johnson',
    rating: 5,
    title: 'Best purchase ever',
    comment: 'Exactly what I needed. Fast shipping and excellent customer service. Will buy again!',
    date: new Date('2024-06-10'),
    verified: true,
    helpful: 32,
    unhelpful: 0
  },
  {
    id: 4,
    author: 'Sarah Wilson',
    rating: 3,
    title: 'Good, but could be better',
    comment: 'It works well enough, but not exceptional. Good value for the price though.',
    date: new Date('2024-06-05'),
    verified: true,
    helpful: 10,
    unhelpful: 3
  },
  {
    id: 5,
    author: 'Tom Brown',
    rating: 4,
    title: 'Solid product',
    comment: 'Very satisfied with this purchase. Great performance and reliable. Recommended!',
    date: new Date('2024-05-28'),
    verified: true,
    helpful: 15,
    unhelpful: 2
  }
])

const selectedRating = ref('')
const sortBy = ref('recent')
const displayedCount = ref(3)
const hasMore = ref(true)

const filteredReviews = computed(() => {
  let filtered = allReviews.value

  // Filter by rating
  if (selectedRating.value) {
    filtered = filtered.filter(r => r.rating === parseInt(selectedRating.value))
  }

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy.value) {
      case 'helpful':
        return b.helpful - a.helpful
      case 'highest':
        return b.rating - a.rating
      case 'lowest':
        return a.rating - b.rating
      case 'recent':
      default:
        return b.date - a.date
    }
  })

  return sorted.slice(0, displayedCount.value)
})

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const markHelpful = (reviewId) => {
  const review = allReviews.value.find(r => r.id === reviewId)
  if (review) {
    review.helpful++
  }
}

const markUnhelpful = (reviewId) => {
  const review = allReviews.value.find(r => r.id === reviewId)
  if (review) {
    review.unhelpful++
  }
}

const loadMore = () => {
  displayedCount.value += 3
  if (displayedCount.value >= allReviews.value.length) {
    hasMore.value = false
  }
}
</script>

<style scoped>
.product-review {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

/* Header */
.review-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: var(--spacing-lg);
  border-bottom: 2px solid var(--neutral-700);
}

.review-title {
  margin: 0;
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.write-review-btn {
  padding: var(--spacing-md) var(--spacing-lg);
  background: var(--primary-blue);
  color: white;
  border: none;
  border-radius: var(--radius-lg);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.write-review-btn:hover {
  background: var(--primary-blue-light);
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.3);
}

/* Controls */
.review-controls {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-lg);
  padding: var(--spacing-lg);
  background: var(--neutral-800);
  border-radius: var(--radius-lg);
  border: 1px solid var(--neutral-700);
}

.filter-group,
.sort-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.filter-group label,
.sort-group label {
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  color: var(--neutral-300);
}

.filter-select,
.sort-select {
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--neutral-900);
  color: var(--neutral-100);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.filter-select:hover,
.sort-select:hover,
.filter-select:focus,
.sort-select:focus {
  border-color: var(--primary-blue);
  outline: none;
}

/* Reviews List */
.reviews-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.review-item {
  padding: var(--spacing-lg);
  background: var(--neutral-800);
  border-radius: var(--radius-lg);
  border: 1px solid var(--neutral-700);
  transition: all var(--transition-fast);
}

.review-item:hover {
  border-color: var(--primary-blue);
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.1);
}

/* Review Header Content */
.review-header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-md);
  gap: var(--spacing-md);
}

.reviewer-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.reviewer-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, var(--primary-blue) 0%, var(--accent-cyan) 100%);
  border-radius: 50%;
  font-weight: var(--font-bold);
  color: white;
  font-size: var(--text-lg);
}

.reviewer-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.reviewer-name {
  margin: 0;
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.review-date {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--neutral-500);
}

.verified-badge {
  padding: var(--spacing-xs) var(--spacing-sm);
  background: rgba(34, 197, 94, 0.2);
  color: #22c55e;
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
}

/* Review Rating */
.review-rating {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-md);
}

.star {
  font-size: var(--text-base);
  opacity: 0.3;
}

.star.filled {
  opacity: 1;
}

.rating-text {
  font-size: var(--text-xs);
  color: var(--neutral-400);
}

/* Review Content */
.review-content {
  margin-bottom: var(--spacing-md);
}

.review-summary {
  margin: 0 0 var(--spacing-sm) 0;
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.review-text {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--neutral-300);
  line-height: var(--line-height-normal);
}

/* Review Helpful */
.review-helpful {
  display: flex;
  gap: var(--spacing-md);
  padding-top: var(--spacing-md);
}

.helpful-btn,
.unhelpful-btn {
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--neutral-700);
  color: var(--neutral-300);
  border: none;
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.helpful-btn:hover {
  background: rgba(34, 197, 94, 0.2);
  color: #22c55e;
}

.unhelpful-btn:hover {
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
}

/* Divider */
.review-divider {
  height: 1px;
  background: var(--neutral-700);
  margin-top: var(--spacing-lg);
}

.review-item:last-child .review-divider {
  display: none;
}

/* No Reviews */
.no-reviews {
  text-align: center;
  padding: var(--spacing-3xl);
  color: var(--neutral-500);
}

/* Load More */
.load-more {
  text-align: center;
  padding: var(--spacing-lg);
}

.load-more-btn {
  padding: var(--spacing-md) var(--spacing-2xl);
  background: var(--neutral-800);
  color: var(--neutral-300);
  border: 2px solid var(--neutral-700);
  border-radius: var(--radius-lg);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.load-more-btn:hover {
  border-color: var(--primary-blue);
  background: rgba(59, 130, 246, 0.1);
  color: var(--primary-blue);
}

/* Responsive */
@media (max-width: 768px) {
  .review-controls {
    grid-template-columns: 1fr;
  }

  .review-header {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-md);
  }

  .write-review-btn {
    width: 100%;
  }
}
</style>
