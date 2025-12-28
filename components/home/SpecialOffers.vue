<template>
  <section class="special-offers py-5 bg-light">
    <div class="container">
      <div class="text-left mb-5">
        <h2 class="fw-bold mb-3">SPECIAL OFFERS</h2>
      </div>
      
      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      </div>
      
      <div v-else-if="error" class="text-center py-5 text-danger">
        Error loading products: {{ error }}
      </div>
      
      <div v-else class="special-slider-container">
        <div class="special-slider">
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
                      <div class="sale-badge">
                        SALE
                      </div>
                    </div>
                    
                    <div class="product-details">
                      <h3 class="product-title">
                        {{ getProduct(slideIndex, productIndex).title }}
                      </h3>
                      
                      <div class="product-pricing">
                        <span class="currency">AED</span>
                        <div class="old-price">
                          <span class="price">{{ getOriginalPrice(slideIndex, productIndex).toFixed(2) }}</span>
                        </div>
                        <div class="new-price">
                          <span class="price">{{ getProduct(slideIndex, productIndex).price.toFixed(2) }}</span>
                        </div>
                      </div>
                    </div>
                 </NuxtLink>
                  
                  <div v-else class="product-card">
                    <div class="product-image">
                      <div class="placeholder-image"></div>
                      <div class="sale-badge">
                        SALE
                      </div>
                    </div>
                    
                    <div class="product-details">
                      <h3 class="product-title">
                        Loading Product...
                      </h3>
                      
                      <div class="product-pricing">
                        <span class="currency">AED</span>
                        <div class="old-price">
                          <span class="price">0.00</span>
                        </div>
                        <div class="new-price">
                          <span class="price">0.00</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <button 
          class="slider-nav prev"
          @click="prevSlide"
          aria-label="Previous slide"
        >
          <span class="arrow">←</span>
        </button>
        <button 
          class="slider-nav next"
          @click="nextSlide"
          aria-label="Next slide"
        >
          <span class="arrow">→</span>
        </button>
        
        <div class="special-indicators">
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
      price: parseFloat(product.price),
      originalPrice: parseFloat(product.price) * 1.3 
    }))
    
  } catch (err) {
    console.error('Error fetching products:', err)
    error.value = err.message
    
    products.value = Array(20).fill(null).map((_, index) => ({
      id: index + 1,
      title: `Special Product ${index + 1}`,
      price: (Math.random() * 100 + 10).toFixed(2),
      originalPrice: (Math.random() * 150 + 20).toFixed(2),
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

const getOriginalPrice = (slideIndex, productIndex) => {
  const product = getProduct(slideIndex, productIndex)
  return product ? product.originalPrice : 0
}

const handleImageError = (event) => {
  event.target.src = '/images/placeholder.jpg'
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

const prevSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + totalSlides.value) % totalSlides.value
  resetAutoSlide()
}

const startAutoSlide = () => {
  autoSlideInterval = setInterval(() => {
    nextSlide()
  }, 4000)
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
.special-offers {
  overflow: hidden;
}

.special-slider-container {
  position: relative;
  margin: 0 auto;
  max-width: 1200px;
}

.special-slider {
  overflow: hidden;
  margin-bottom: 40px;
}

.slides-wrapper {
  display: flex;
  transition: transform 0.6s ease-in-out;
}

.slide {
  min-width: 100%;
  padding: 0 10px;
}

.products-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.product-card-wrapper {
  perspective: 1000px;
}

.product-card {
  background: white;
  border-radius: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  overflow: hidden;
  height: 100%;
  border: 1px solid #eee;
    text-decoration:none

}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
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
  transform: scale(1.05);
}

.sale-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #dc3545;
  color: white;
  padding: 5px 12px;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  border-radius: 0;
}

.product-details {
  padding: 20px;
  text-align: center;
}

.product-title {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 15px;
  color: #333;
  height: 40px;
  overflow: hidden;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.product-pricing {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  margin-top: 10px;
}

.old-price {
  color: #000000;
  text-decoration: line-through;
  font-size: 0.9rem;
}

.new-price {
  color: #000000;
  font-size: 1.1rem;
  font-weight: 700;
}

.currency {
  font-size: 0.8em;
  margin-right: 2px;
  font-weight: 600;
  color: #000000;
}

.slider-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  background: white;
  border: 2px solid #333;
  border-radius: 0;
  font-size: 24px;
  color: #333;
  cursor: pointer;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.slider-nav:hover {
  background: #333;
  color: white;
  transform: translateY(-50%) scale(1.1);
}

.slider-nav:active {
  transform: translateY(-50%) scale(0.95);
}

.slider-nav.prev {
  left: -60px;
}

.slider-nav.next {
  right: -60px;
}

.arrow {
  font-weight: bold;
  line-height: 2;
}

.special-indicators {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin: 0;
  padding: 0;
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
  background: rgba(0, 0, 0, 0.4);
}

.indicator.active {
  background: #333;
  transform: scale(1.2);
}

@media (max-width: 1400px) {
  .slider-nav.prev {
    left: -30px;
  }
  
  .slider-nav.next {
    right: -30px;
  }
}

@media (max-width: 1200px) {
  .products-row {
    grid-template-columns: repeat(4, 1fr);
    gap: 15px;
  }
  
  .product-image {
    height: 200px;
  }
}

@media (max-width: 992px) {
  .products-row {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
  
  .product-image {
    height: 180px;
  }
  
  .slider-nav {
    width: 45px;
    height: 45px;
    font-size: 20px;
  }
  
  .slider-nav.prev {
    left: -20px;
  }
  
  .slider-nav.next {
    right: -20px;
  }
}

@media (max-width: 768px) {
  .products-row {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
  }
  
  .product-image {
    height: 160px;
  }
  
  .product-details {
    padding: 15px;
  }
  
  .product-title {
    font-size: 0.9rem;
    height: 35px;
  }
  
  .slider-nav {
    width: 40px;
    height: 40px;
    font-size: 18px;
    border-width: 1px;
  }
  
  .slider-nav.prev {
    left: -10px;
  }
  
  .slider-nav.next {
    right: -10px;
  }
  
  .special-indicators {
    margin-top: 20px;
  }
}

@media (max-width: 576px) {
  .products-row {
    grid-template-columns: 1fr;
    gap: 15px;
    max-width: 280px;
    margin: 0 auto;
  }
  
  .product-image {
    height: 200px;
  }
  
  .product-title {
    height: auto;
    min-height: 40px;
  }
  
  .slider-nav {
    width: 35px;
    height: 35px;
    font-size: 16px;
  }
  
  .slider-nav.prev {
    left: 5px;
  }
  
  .slider-nav.next {
    right: 5px;
  }
}
</style>