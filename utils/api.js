import axios from 'axios'

const API_BASE = 'https://fakestoreapi.com'

export const api = {
 async getProducts(limit = 20) {
    try {
      const response = await fetch(`https://fakestoreapi.com/products?limit=${limit}`)
      return await response.json()
    } catch (error) {
      console.error('Error fetching products:', error)
      return []
    }
  },
  
  async getProduct(id) {
    try {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`)
      return await response.json()
    } catch (error) {
      console.error('Error fetching product:', error)
      return null
    }
  },
  
  async getProductsByCategory(category, limit = 20) {
    try {
      const response = await fetch(`https://fakestoreapi.com/products/category/${category}?limit=${limit}`)
      return await response.json()
    } catch (error) {
      console.error('Error fetching products by category:', error)
      return []
    }
  },
  
  async getCategories() {
    try {
      const response = await axios.get(`${API_BASE}/products/categories`)
      return response.data
    } catch (error) {
      console.error('Error fetching categories:', error)
      return ['electronics', 'jewelery', 'men\'s clothing', 'women\'s clothing']
    }
  }
}