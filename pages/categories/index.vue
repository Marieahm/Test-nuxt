<template>
  <div>
    
    <section class="categories-page py-5">
      <div class="container">
        <div class="text-center mb-5">
          <h1 class="display-5 fw-bold mb-3">Shop by Category</h1>
          <p class="text-muted">Browse our wide range of product categories</p>
        </div>
        
        <div class="row">
          <div 
            v-for="category in categories"
            :key="category.id"
            class="col-md-3 col-sm-6 mb-4"
          >
            <NuxtLink 
              :to="`/categories/${encodeURIComponent(category.slug)}`"
              class="category-card"
            >
              <div class="category-icon mb-3">
                <i :class="category.icon"></i>
              </div>
              <h3 class="h5 fw-bold">{{ category.name }}</h3>
              <p class="text-muted small">{{ category.description }}</p>
              <span class="category-link">Browse Products →</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
    
  </div>
</template>

<script setup>
const categories = [
  {
    id: 1,
    name: "Electronics",
    slug: "electronics",
    description: "Latest gadgets and devices",
    icon: "bi bi-laptop"
  },
  {
    id: 2,
    name: "Jewelery",
    slug: "jewelery",
    description: "Beautiful jewelry pieces",
    icon: "bi bi-gem"
  },
  {
    id: 3,
    name: "Men's Clothing",
    slug: "men's clothing",
    description: "Trendy men's fashion",
    icon: "bi bi-person"
  },
  {
    id: 4,
    name: "Women's Clothing",
    slug: "women's clothing",
    description: "Elegant women's fashion",
    icon: "bi bi-person"
  }
]
</script>

<style scoped>
.category-card {
  display: block;
  background: white;
  padding: 30px 20px;
  border-radius: 10px;
  text-align: center;
  text-decoration: none;
  color: inherit;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
}

.category-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0,0,0,0.15);
  color: inherit;
}

.category-icon {
  font-size: 2.5rem;
  color: #333;
}

.category-link {
  color: #FFD700;
  font-weight: 500;
  font-size: 0.9rem;
}
</style>