import { ref } from 'vue'
import { api } from '~/utils/api'

export const useProducts = () => {
  const products = ref([])
  const categories = ref([])
  const loading = ref(false)
  const error = ref(null)

  const fetchProducts = async (category = '') => {
    try {
      loading.value = true
      error.value = null
      
      let data
      if (category) {
        data = await api.getProductsByCategory(category)
      } else {
        data = await api.getProducts()
      }
      
      products.value = data.map(product => ({
        ...product,
        price: parseFloat(product.price),
        discount: Math.random() > 0.7 ? Math.floor(Math.random() * 30) + 10 : 0
      }))
    } catch (err) {
      error.value = 'Failed to load products. Please try again later.'
      console.error('Error fetching products:', err)
    } finally {
      loading.value = false
    }
  }

  const fetchCategories = async () => {
    try {
      const data = await api.getCategories()
      categories.value = data.map(category => ({
        id: category,
        name: formatCategoryName(category),
        slug: category
      }))
    } catch (err) {
      console.error('Error fetching categories:', err)
      categories.value = [
        { id: 'electronics', name: 'Electronics', slug: 'electronics' },
        { id: 'jewelery', name: 'Jewelery', slug: 'jewelery' },
        { id: 'men\'s clothing', name: 'Men\'s Clothing', slug: 'men\'s clothing' },
        { id: 'women\'s clothing', name: 'Women\'s Clothing', slug: 'women\'s clothing' }
      ]
    }
  }

  const formatCategoryName = (category) => {
    if (category === "men's clothing") return "Men's Clothing"
    if (category === "women's clothing") return "Women's Clothing"
    return category.charAt(0).toUpperCase() + category.slice(1)
  }

  const getProductById = async (id) => {
    try {
      loading.value = true
      const product = await api.getProduct(id)
      return product ? {
        ...product,
        price: parseFloat(product.price),
        discount: Math.random() > 0.7 ? Math.floor(Math.random() * 30) + 10 : 0
      } : null
    } catch (err) {
      console.error(`Error fetching product ${id}:`, err)
      return null
    } finally {
      loading.value = false
    }
  }

  return {
    products,
    categories,
    loading,
    error,
    fetchProducts,
    fetchCategories,
    getProductById,
    formatCategoryName
  }
}