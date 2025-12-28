<template>
  <div>
    <div class="container py-5">
      <h1 class="display-5 fw-bold mb-4">Shopping Cart</h1>
      
      <div v-if="!hasItems" class="text-center py-5">
        <i class="bi bi-cart-x fs-1 text-muted mb-3"></i>
        <h3>Your cart is empty</h3>
        <p class="text-muted mb-4">Add some products to get started!</p>
        <NuxtLink to="/" class="btn btn-dark btn-lg">
          Continue Shopping
        </NuxtLink>
      </div>
      
      <div v-else class="row">
        <div class="col-lg-8">
          <div class="card shadow-sm">
            <div class="card-body">
              <div v-for="item in cartItems" :key="item.id" class="cart-item border-bottom py-3">
                <div class="row align-items-center">
                  <div class="col-md-2">
                    <img :src="item.image" :alt="item.title" class="img-fluid rounded">
                  </div>
                  <div class="col-md-5">
                    <h5 class="mb-1">{{ item.title }}</h5>
                    <p class="text-muted mb-0 small">{{ formatCategoryName(item.category) }}</p>
                  </div>
                  <div class="col-md-3">
                    <div class="input-group input-group-sm">
                      <button class="btn btn-outline-dark" @click="updateQuantity(item.id, item.quantity - 1)">
                        <i class="bi bi-dash"></i>
                      </button>
                      <input 
                        type="number" 
                        class="form-control text-center" 
                        :value="item.quantity"
                        @change="updateQuantity(item.id, $event.target.value)"
                        min="1"
                        max="99"
                      >
                      <button class="btn btn-outline-dark" @click="updateQuantity(item.id, item.quantity + 1)">
                        <i class="bi bi-plus"></i>
                      </button>
                    </div>
                  </div>
                  <div class="col-md-2 text-end">
                    <h5 class="mb-0">AED {{ (item.price * item.quantity).toFixed(2) }}</h5>
                    <button class="btn btn-link text-danger btn-sm" @click="removeItem(item.id)">
                      <i class="bi bi-trash"></i> Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="col-lg-4">
          <div class="card shadow-sm">
            <div class="card-body">
              <h5 class="card-title mb-4">Order Summary</h5>
              
              <div class="d-flex justify-content-between mb-2">
                <span>Subtotal ({{ cartCount }} items)</span>
                <span class="fw-bold">AED {{ cartTotal.toFixed(2) }}</span>
              </div>
              
              <div class="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span class="text-success">Free</span>
              </div>
              
              <div class="d-flex justify-content-between mb-4 border-top pt-3">
                <span class="h5">Total</span>
                <span class="h4 fw-bold text-gold">AED {{ cartTotal.toFixed(2) }}</span>
              </div>
              
              <button class="btn btn-dark btn-lg w-100 mb-3" @click="proceedToCheckout">
                Proceed to Checkout
              </button>
              
              <button class="btn btn-outline-dark w-100" @click="clearCart">
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'

const cartStore = useCartStore()
const { cartItems, cartCount, cartTotal, hasItems } = storeToRefs(cartStore)

const formatCategoryName = (category) => {
  if (category === "men's clothing") return "Men's Clothing"
  if (category === "women's clothing") return "Women's Clothing"
  return category?.charAt(0)?.toUpperCase() + category?.slice(1) || ''
}

const updateQuantity = (productId, quantity) => {
  cartStore.updateQuantity(productId, parseInt(quantity))
}

const removeItem = (productId) => {
  if (confirm('Are you sure you want to remove this item?')) {
    cartStore.removeFromCart(productId)
  }
}

const clearCart = () => {
  if (confirm('Are you sure you want to clear your cart?')) {
    cartStore.clearCart()
  }
}

const proceedToCheckout = () => {
  alert('Checkout functionality will be implemented here.')
}
</script>

<style scoped>
.cart-item:last-child {
  border-bottom: none !important;
}
</style>