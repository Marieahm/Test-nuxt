import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    total: 0,
    discount: 0
  }),
  
  getters: {
    cartCount: (state) => {
      return state.items.reduce((count, item) => count + item.quantity, 0)
    },
    cartItems: (state) => state.items,
    cartTotal: (state) => state.total,
    hasItems: (state) => state.items.length > 0
  },
  
  actions: {
    addToCart(product, quantity = 1) {
      const existingItem = this.items.find(item => item.id === product.id)
      
      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        this.items.push({
          ...product,
          quantity,
          addedAt: new Date().toISOString()
        })
      }
      
      this.calculateTotal()
      
      this.saveToLocalStorage()
    },
    
    removeFromCart(productId) {
      this.items = this.items.filter(item => item.id !== productId)
      this.calculateTotal()
      this.saveToLocalStorage()
    },
    
    updateQuantity(productId, quantity) {
      const item = this.items.find(item => item.id === productId)
      if (item) {
        item.quantity = Math.max(1, Math.min(99, quantity))
        this.calculateTotal()
        this.saveToLocalStorage()
      }
    },
    
    calculateTotal() {
      this.total = this.items.reduce((sum, item) => {
        return sum + (item.price * item.quantity)
      }, 0)
    },
    
    clearCart() {
      this.items = []
      this.total = 0
      this.discount = 0
      this.saveToLocalStorage()
    },
    
    saveToLocalStorage() {
      if (process.client) {
        localStorage.setItem('cart', JSON.stringify({
          items: this.items,
          total: this.total,
          discount: this.discount
        }))
      }
    },
    
    loadFromLocalStorage() {
      if (process.client) {
        const savedCart = localStorage.getItem('cart')
        if (savedCart) {
          const { items, total, discount } = JSON.parse(savedCart)
          this.items = items
          this.total = total
          this.discount = discount
        }
      }
    }
  }
})