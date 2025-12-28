<template>
  <div>
    
    <section class="category-page py-5">
      <div class="container">
        <div class="category-header mb-5 text-center">
          <h1 class="display-5 fw-bold mb-3">{{ formatCategoryName(categoryName) }}</h1>
          <p class="text-muted">Discover our amazing collection of {{ categoryName.toLowerCase() }}</p>
        </div>
        
        <div v-if="loading" class="text-center py-5">
          <div class="spinner-border text-dark" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
        
        <div v-else-if="error" class="text-center py-5">
          <div class="alert alert-danger" role="alert">
            <i class="bi bi-exclamation-triangle me-2"></i>
            Error loading products: {{ error }}
          </div>
          <NuxtLink to="/" class="btn btn-dark mt-3">
            ← Back to Home
          </NuxtLink>
        </div>
        
        <div v-else-if="products.length > 0" class="products-grid">
          <div class="row">
            <div 
              v-for="product in products"
              :key="product.id"
              class="col-lg-3 col-md-4 col-sm-6 mb-4"
            >
              <div class="product-card">
                <NuxtLink 
                  :to="`/product/${product.id}`"
                  class="product-link"
                >
                  <div class="product-image">
                    <img 
                      :src="product.image" 
                      :alt="product.title"
                      class="img-fluid"
                      @error="handleImageError"
                    />
                    <div class="category-badge">
                      {{ formatCategoryName(product.category) }}
                    </div>
                  </div>
                  
                  <div class="product-info">
                    <h3 class="product-title">
                      {{ product.title }}
                    </h3>
                    
                    <div class="product-rating mb-2">
                      <div class="stars">
                        <span 
                          v-for="star in 5" 
                          :key="star"
                          class="star"
                          :class="{ filled: star <= Math.round(product.rating?.rate || 0) }"
                        >
                          ★
                        </span>
                        <span class="rating-count ms-1">
                          ({{ product.rating?.count || 0 }})
                        </span>
                      </div>
                    </div>
                    
                    <div class="product-price">
                      <span class="currency">AED</span>
                      <span class="price">{{ product.price.toFixed(2) }}</span>
                    </div>
                  </div>
                </NuxtLink>
              
              </div>
            </div>
          </div>
          
          <div class="mt-4 text-center">
            <p class="text-muted">
              Showing {{ products.length }} products in {{ formatCategoryName(categoryName) }}
            </p>
          </div>
        </div>
        
        <div v-else class="text-center py-5">
          <i class="bi bi-inbox fs-1 text-muted mb-3"></i>
          <h3>No products found</h3>
          <p class="text-muted mb-4">There are no products in this category at the moment.</p>
          <NuxtLink to="/" class="btn btn-dark">
            ← Back to Home
          </NuxtLink>
        </div>
      </div>
    </section>
    
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from '#app'

const route = useRoute()
const products = ref([])
const loading = ref(true)
const error = ref(null)

const cartStore = useCartStore()

const categoryName = computed(() => {
  return decodeURIComponent(route.params.id)
})

const formatCategoryName = (name) => {
  if (!name) return ''
  
  const formatted = name
    .replace(/%20/g, ' ')
    .replace(/electronics/i, 'Electronics')
    .replace(/jewelery/i, 'Jewelery')
    .replace(/men's clothing/i, "Men's Clothing")
    .replace(/women's clothing/i, "Women's Clothing")
  
  return formatted
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
}

const fetchCategoryProducts = async () => {
  try {
    loading.value = true
    error.value = null
    
    const category = categoryName.value
      .toLowerCase()
      .replace(/%20/g, '%20')
    
    const response = await fetch(`https://fakestoreapi.com/products/category/${category}`)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    products.value = data.map(product => ({
      ...product,
      price: parseFloat(product.price)
    }))
    
  } catch (err) {
    console.error('Error fetching category products:', err)
    error.value = err.message
  } finally {
    loading.value = false
  }
}

const handleImageError = (event) => {
  event.target.src = '/images/placeholder.jpg'
}

onMounted(() => {
  fetchCategoryProducts()
})

watch(() => route.params.id, () => {
  fetchCategoryProducts()
})
</script>

<style scoped>
.category-page {
  background-color: #f8f9fa;
  min-height: 70vh;
}

.category-header {
  padding: 2rem 0;
  border-bottom: 1px solid #dee2e6;
}

.product-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0,0,0,0.15);
}

.product-link {
  text-decoration: none;
  color: inherit;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.product-image {
  position: relative;
  height: 200px;
  overflow: hidden;
  background: white;
  padding: 20px;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.category-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 0.7rem;
  font-weight: 600;
}

.product-info {
  padding: 15px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.product-title {
  font-size: 0.95rem;
  font-weight: 600;
  margin-bottom: 10px;
  color: #333;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-rating {
  margin-bottom: auto;
}

.stars {
  display: flex;
  align-items: center;
}

.star {
  color: #ddd;
  font-size: 0.9rem;
  margin-right: 1px;
}

.star.filled {
  color: #ffc107;
}

.rating-count {
  color: #666;
  font-size: 0.8rem;
}

.product-price {
  margin-top: 10px;
  display: flex;
  align-items: baseline;
  gap: 3px;
}

.product-price .currency {
  font-size: 0.9rem;
  font-weight: 500;
  color: #666;
}

.product-price .price {
  font-size: 1.2rem;
  font-weight: 700;
  color: #333;
}


@media (max-width: 1200px) {
  .col-lg-3 {
    width: 25%;
  }
}

@media (max-width: 992px) {
  .col-lg-3 {
    width: 33.333%;
  }
  .col-md-4 {
    width: 50%;
  }
  
  .product-image {
    height: 180px;
  }
}

@media (max-width: 768px) {
  .col-md-4 {
    width: 50%;
  }
  
  .product-image {
    height: 160px;
    padding: 15px;
  }
  
  .category-header h1 {
    font-size: 2rem;
  }
}

@media (max-width: 576px) {
  .col-sm-6 {
    width: 100%;
  }
  
  .product-card {
    max-width: 300px;
    margin: 0 auto;
  }
  
  .product-image {
    height: 200px;
  }
  
  .category-header h1 {
    font-size: 1.8rem;
  }
  
  .category-header p {
    font-size: 1rem;
  }
}
</style>