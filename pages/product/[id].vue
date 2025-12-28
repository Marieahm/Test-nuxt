<template>
  <div>
    
    <section class="product-detail py-5 bg-light">
      <div class="container">
        <div v-if="loading" class="text-center py-5">
          <div class="spinner-border"></div>
        </div>
        
        <div v-else-if="error" class="text-center py-5">
          <p class="text-danger">Error: {{ error }}</p>
          <NuxtLink to="/" class="btn btn-dark">← Back</NuxtLink>
        </div>
        
        <div v-else-if="product" class="row">
          <div class="col-md-6">
            <div class="product-image mb-4">
              <img 
                :src="product.image" 
                :alt="product.title"
                class="img-fluid rounded shadow"
              />
            </div>
          </div>
          
          <div class="col-md-6">
            <div class="product-info">
              <h1 class="fw-bold mb-3">{{ product.title }}</h1>
              
              <div class="product-price mb-4">
                <div class="current-price">
                  <span class="h3 fw-bold">AED {{ product.price.toFixed(2) }}</span>
                </div>
              </div>
              
              <div class="rating mb-4">
                <div class="stars">
                  <span 
                    v-for="star in 5" 
                    :key="star"
                    class="text-warning"
                    :class="{ 'text-muted': star > Math.round(product.rating?.rate || 0) }"
                  >
                    ★
                  </span>
                  <span class="ms-2">
                    ({{ product.rating?.count || 0 }} reviews)
                  </span>
                </div>
              </div>
              
              <div class="description mb-4">
                <p class="text-muted">{{ product.description }}</p>
              </div>
              
              <div class="quantity-selector mb-4">
                <label class="form-label fw-medium">Quantity:</label>
                <div class="d-flex align-items-center" style="max-width: 150px;">
                  <button 
                    class="btn btn-outline-dark"
                    @click="decreaseQuantity"
                    :disabled="quantity <= 1"
                  >
                    <i class="bi bi-dash"></i>
                  </button>
                  <input 
                    type="number" 
                    class="form-control text-center mx-2"
                    v-model.number="quantity"
                    min="1"
                    max="99"
                    @change="validateQuantity"
                  />
                  <button 
                    class="btn btn-outline-dark"
                    @click="increaseQuantity"
                    :disabled="quantity >= 99"
                  >
                    <i class="bi bi-plus"></i>
                  </button>
                </div>
              </div>
              
              <div class="actions">
                <button @click="addToCart" class="btn btn-dark btn-lg w-100 mb-2">
                  <i class="bi bi-cart-plus me-2"></i>
                  Add to Cart
                </button>
                <button @click="addToWishlist" class="btn btn-outline-dark btn-lg w-100">
                  <i class="bi bi-heart me-2"></i>
                  Add to Wishlist
                </button>
                
                <div v-if="isInCart" class="mt-3">
                  <NuxtLink to="/cart" class="btn btn-success btn-lg w-100">
                    <i class="bi bi-cart-check me-2"></i>
                    Go to Cart ({{ cartQuantity }} in cart)
                  </NuxtLink>
                </div>
              </div>
              
              <div v-if="showSuccessMessage" class="alert alert-success mt-3" role="alert">
                <i class="bi bi-check-circle me-2"></i>
                Product added to cart successfully!
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from '#app'

const route = useRoute()
const product = ref(null)
const loading = ref(true)
const error = ref(null)
const quantity = ref(1)
const showSuccessMessage = ref(false)

const cartStore = useCartStore()

const isInCart = computed(() => {
  if (!product.value) return false
  return cartStore.items.some(item => item.id === product.value.id)
})

const cartQuantity = computed(() => {
  if (!product.value) return 0
  const cartItem = cartStore.items.find(item => item.id === product.value.id)
  return cartItem ? cartItem.quantity : 0
})

const fetchProduct = async () => {
  try {
    loading.value = true
    const response = await fetch(`https://fakestoreapi.com/products/${route.params.id}`)
    const data = await response.json()
    product.value = { ...data, price: parseFloat(data.price) }
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

const increaseQuantity = () => {
  if (quantity.value < 99) {
    quantity.value++
  }
}

const decreaseQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

const validateQuantity = () => {
  if (quantity.value < 1) quantity.value = 1
  if (quantity.value > 99) quantity.value = 99
}

const addToCart = () => {
  if (!product.value) return
  
  cartStore.addToCart(product.value, quantity.value)
  
  showSuccessMessage.value = true
  
  setTimeout(() => {
    showSuccessMessage.value = false
  }, 3000)
  
  quantity.value = 1
}

const addToWishlist = () => {
  alert(`${product.value.title} added to wishlist!`)
}

onMounted(() => {
  fetchProduct()
})
</script>

<style scoped>
.product-image img {
  max-height: 400px;
  object-fit: contain;
  padding: 20px;
  background: white;
}

.product-info {
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.actions .btn {
  padding: 15px;
}

.quantity-selector input {
  width: 60px;
}

.quantity-selector .btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}
</style>