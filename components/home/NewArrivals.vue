<template>
  <section class="new-arrivals py-5">
    <div class="container">
      <div class="text-left mb-5">
        <h2 class="fw-bold mb-3">NEW ARRIVALS</h2>
      </div>
      
      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      </div>
      
      <div v-else-if="error" class="text-center py-5 text-danger">
        Error loading products: {{ error }}
      </div>
      
      <div v-else class="arrivals-slider-container">
        <div class="arrivals-slider">
          <div 
            class="slides-wrapper"
            :style="{ transform: `translateX(-${currentSlide * 100}%)` }"
          >
            <div 
              v-for="slideIndex in totalSlides" 
              :key="slideIndex"
              class="slide"
            >
              <div class="products-row">
                <div 
                  v-for="productIndex in 4" 
                  :key="productIndex"
                  class="product-card-wrapper"
                >
              
                  <NuxtLink 
                      v-if="getProduct(slideIndex, productIndex)"
                      :to="`/product/${getProduct(slideIndex, productIndex).id}`"
                      class="product-card"
                    >
                    <div class="product-image">
                      <img 
                        :src="getProduct(slideIndex, productIndex).image"
                        :alt="getProduct(slideIndex, productIndex).title"
                        class="img-fluid"
                        @error="handleImageError"
                      >
                      <div class="new-badge">
                        NEW
                      </div>
                    </div>
                    
                    <div class="product-details">
                      <h3 class="product-title">
                        {{ getProduct(slideIndex, productIndex).title }}
                      </h3>
                      
                      <div class="product-price">
                        <span class="currency">AED</span>
                        <span class="price">{{ getProduct(slideIndex, productIndex).price.toFixed(2) }}</span>
                      </div>
                    </div>
                  </NuxtLink>
                  <div v-else class="product-card">
                    <div class="product-image">
                      <div class="placeholder-image"></div>
                      <div class="new-badge">
                        NEW
                      </div>
                    </div>
                    
                    <div class="product-details">
                      <h3 class="product-title">
                        Loading Product...
                      </h3>
                      
                      <div class="product-price">
                        <span class="currency">AED</span>
                        <span class="price">0.00</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="arrivals-indicators">
          <button 
            v-for="n in totalSlides" 
            :key="n"
            class="indicator"
            :class="{ active: currentSlide === n - 1 }"
            @click="goToSlide(n - 1)"
            :aria-label="`Go to slide ${n}`"
          ></button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'

const currentSlide = ref(0)
const products = ref([])
const loading = ref(true)
const error = ref(null)
let autoSlideInterval = null

const totalSlides = computed(() => {
  return Math.ceil(products.value.length / 4)
})

const fetchProducts = async () => {
  try {
    loading.value = true
    error.value = null
    
    const response = await fetch('https://fakestoreapi.com/products')
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    
    products.value = data.slice(0, 20).map(product => ({
      ...product,
      price: parseFloat(product.price)
    }))
    
  } catch (err) {
    console.error('Error fetching products:', err)
    error.value = err.message
    
    products.value = Array(20).fill(null).map((_, index) => ({
      id: index + 1,
      title: `Product ${index + 1}`,
      price: (Math.random() * 100 + 10).toFixed(2),
      image: `/images/placeholder.jpg`,
      category: 'electronics'
    }))
  } finally {
    loading.value = false
  }
}

const getProduct = (slideIndex, productIndex) => {
  const index = (slideIndex - 1) * 4 + (productIndex - 1)
  return products.value[index] || null
}

const handleImageError = (event) => {
  event.target.src = '/images/F.jpg'
}

const goToSlide = (slideIndex) => {
  if (slideIndex >= 0 && slideIndex < totalSlides.value) {
    currentSlide.value = slideIndex
    resetAutoSlide()
  }
}

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % totalSlides.value
  resetAutoSlide()
}

const startAutoSlide = () => {
  autoSlideInterval = setInterval(() => {
    nextSlide()
  }, 5000)
}

const resetAutoSlide = () => {
  if (autoSlideInterval) {
    clearInterval(autoSlideInterval)
    startAutoSlide()
  }
}

onMounted(async () => {
  await fetchProducts()
  if (totalSlides.value > 0) {
    startAutoSlide()
  }
})

onUnmounted(() => {
  if (autoSlideInterval) {
    clearInterval(autoSlideInterval)
  }
})
</script>

<style scoped>
.new-arrivals {
  background-color: #f8f9fa;
  overflow: hidden;
}

.arrivals-slider-container {
  position: relative;
  margin: 0 auto;
  max-width: 1200px;
  padding: 0 20px;
}

.arrivals-slider {
  overflow: hidden;
  margin-bottom: 30px;
}

.slides-wrapper {
  display: flex;
  transition: transform 0.6s ease-in-out;
}

.slide {
  min-width: 100%;
  padding: 0 5px;
}

.products-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}

.product-card-wrapper {
  perspective: 1000px;
}

.product-card {
  background: white;
  border: none;
  transition: all 0.3s ease;
  overflow: hidden;
  height: 100%;
  position: relative;
  text-decoration:none
}

.product-card:hover {
  transform: translateY(-3px);
}

.product-image {
  position: relative;
  width: 100%;
  height: 220px;
  overflow: hidden;
  background: #f8f9fa;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.5s ease;
  background: white;
  padding: 10px;
}

.placeholder-image {
  width: 100%;
  height: 100%;
  background: #e9ecef;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6c757d;
}

.product-card:hover .product-image img {
  transform: scale(1.03);
}

.new-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: #28a745;
  color: white;
  padding: 4px 10px;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.product-details {
  padding: 15px;
  text-align: center;
}

.product-title {
  font-size: 0.95rem;
  font-weight: 500;
  margin-bottom: 10px;
  color: #333;
  height: 40px;
  overflow: hidden;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.product-price {
  color: #000;
  font-size: 1rem;
  font-weight: 600;
  display: flex;
  justify-content: center;
  align-items: baseline;
  gap: 3px;
}

.currency {
  font-size: 0.8em;
  font-weight: 500;
}

.price {
  font-size: 1.1em;
}

.arrivals-indicators {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
}

.indicator {
  width: 30px;
  height: 3px;
  background-color: rgba(0, 0, 0, 0.15);
  border: none;
  cursor: pointer;
  padding: 0;
  transition: all 0.3s ease;
}

.indicator:hover {
  background-color: rgba(0, 0, 0, 0.3);
}

.indicator.active {
  background-color: #000;
  width: 40px;
}

@media (max-width: 1200px) {
  .products-row {
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
  }
  
  .product-image {
    height: 200px;
  }
}

@media (max-width: 992px) {
  .products-row {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
  }
  
  .product-image {
    height: 180px;
  }
}

@media (max-width: 768px) {
  .products-row {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  
  .product-image {
    height: 160px;
  }
  
  .product-details {
    padding: 12px;
  }
  
  .product-title {
    font-size: 0.9rem;
    height: 35px;
  }
  
  .arrivals-indicators {
    margin-top: 15px;
  }
}

@media (max-width: 576px) {
  .arrivals-slider-container {
    padding: 0 10px;
  }
  
  .products-row {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  
  .product-image {
    height: 150px;
  }
  
  .product-title {
    font-size: 0.85rem;
    height: 32px;
  }
  
  .product-price {
    font-size: 0.9rem;
  }
  
  .indicator {
    width: 25px;
    height: 2px;
  }
  
  .indicator.active {
    width: 30px;
  }
}

@media (max-width: 400px) {
  .products-row {
    grid-template-columns: 1fr;
    gap: 15px;
    max-width: 250px;
    margin: 0 auto;
  }
  
  .product-image {
    height: 180px;
  }
}
</style>