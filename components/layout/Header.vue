<template>
  <header class="bg-white text-black sticky-top">
    <nav class="navbar navbar-expand-lg py-1 d-none d-lg-block">
      <div class="container px-3">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <NuxtLink to="/" class="nav-link">Home</NuxtLink>
          </li>
          <li class="nav-item">
            <NuxtLink to="/about" class="nav-link">About Us</NuxtLink>
          </li>
          <li class="nav-item">
            <NuxtLink to="/media" class="nav-link">Media Center</NuxtLink>
          </li>
          <li class="nav-item">
            <NuxtLink to="/contact" class="nav-link">Contact Us</NuxtLink>
          </li>
          <li class="nav-item">
            <button class="btn btn-link nav-link fw-bold">AR</button>
          </li>
        </ul>
      </div>
    </nav>

    <nav class="navbar navbar-expand-lg py-1">
      <div class="container px-3">
        <NuxtLink to="/" class="navbar-brand me-3">
          <img 
            src="/images/DEVELOPER_TEST-LogoBlack.png" 
            alt="Logo" 
            class="logo-img"
          >
        </NuxtLink>

        <button 
          class="navbar-toggler d-lg-none me-3" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarMainMobile"
          aria-controls="navbarMainMobile" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse d-lg-block" id="navbarCategories">
          <ul class="navbar-nav mx-auto mb-0 mb-lg-0">
            <li class="nav-item mx-2">
              <NuxtLink to="/categories/electronics" class="nav-link fw-medium">
                ELECTRONICS
              </NuxtLink>
            </li>
            <li class="nav-item mx-2">
              <NuxtLink to="/categories/jewelery" class="nav-link fw-medium">
                JEWELERY
              </NuxtLink>
            </li>
            <li class="nav-item mx-2">
              <NuxtLink to="/categories/men's%20clothing" class="nav-link fw-medium">
                MEN CLOTHING
              </NuxtLink>
            </li>
            <li class="nav-item mx-2">
              <NuxtLink to="/categories/women's%20clothing" class="nav-link fw-medium">
                WOMEN CLOTHING
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="input-group me-3 search-container">
          <input 
            type="text" 
            class="form-control search-input"
            placeholder="Search"
          >
          <button 
            class="btn search-btn" 
            type="button"
          >
            <img 
              src="/images/Search-Mouve.png" 
              alt="Search" 
              class="search-icon"
            >
          </button>
        </div>

        <div class="d-flex gap-3 header-icons">
          <button class="btn btn-link text-dark p-0 icon-btn" @click="handleProfile">
            <img 
              src="/images/Login.png" 
              alt="Profile" 
              class="icon-img"
            >
          </button>
            
          <button class="btn btn-link text-dark p-0 icon-btn" @click="handleWishlist">
            <img 
              src="/images/heart_11613265.png" 
              alt="Wishlist" 
              class="icon-img"
            >
          </button>

          <NuxtLink to="/cart" class="text-dark position-relative icon-btn" >
            <img 
              src="/images/Cart.png" 
              alt="Cart" 
              class="icon-img"
            >
            <span 
              v-if="cartCount > 0"
              class="badge rounded-pill bg-danger cart-count"
            >
              {{ cartCount }}
            </span>
          </NuxtLink>
        </div>
      </div>
    </nav>

    <div class="mobile-menu-overlay" :class="{ 'active': mobileMenuOpen }" @click="closeMobileMenu"></div>
    <div class="mobile-menu" :class="{ 'active': mobileMenuOpen }">

      <button class="mobile-menu-close" @click="closeMobileMenu">
        <i class="bi bi-x"></i>
      </button>
      
      <div class="mobile-menu-content">
        <div class="mobile-menu-section">
          <h4 class="mobile-menu-title">Navigation</h4>
          <ul class="mobile-menu-list">
            <li>
              <NuxtLink to="/" class="mobile-menu-link" @click="closeMobileMenu">
                <i class="bi bi-house me-2"></i>
                Home
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/about" class="mobile-menu-link" @click="closeMobileMenu">
                <i class="bi bi-info-circle me-2"></i>
                About Us
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/media" class="mobile-menu-link" @click="closeMobileMenu">
                <i class="bi bi-camera-video me-2"></i>
                Media Center
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/contact" class="mobile-menu-link" @click="closeMobileMenu">
                <i class="bi bi-envelope me-2"></i>
                Contact Us
              </NuxtLink>
            </li>
            <li>
              <button class="mobile-menu-link" @click="toggleLanguage">
                <i class="bi bi-translate me-2"></i>
                Arabic  / English
              </button>
            </li>
          </ul>
        </div>
        
        <div class="mobile-menu-section">
          <h4 class="mobile-menu-title">Categories</h4>
          <ul class="mobile-menu-list">
            <li>
              <NuxtLink to="/categories/electronics" class="mobile-menu-link" @click="closeMobileMenu">
                <i class="bi bi-laptop me-2"></i>
                ELECTRONICS
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/categories/jewelery" class="mobile-menu-link" @click="closeMobileMenu">
                <i class="bi bi-gem me-2"></i>
                JEWELERY
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/categories/men's%20clothing" class="mobile-menu-link" @click="closeMobileMenu">
                <i class="bi bi-person me-2"></i>
                MEN CLOTHING
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/categories/women's%20clothing" class="mobile-menu-link" @click="closeMobileMenu">
                <i class="bi bi-person me-2"></i>
                WOMEN CLOTHING
              </NuxtLink>
            </li>
          </ul>
        </div>
       
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '~/stores/cart'

const cartStore = useCartStore()
const cartCount = cartStore.cartCount
const mobileMenuOpen = ref(false)

const openMobileMenu = () => {
  mobileMenuOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
  document.body.style.overflow = 'auto'
}

const toggleLanguage = () => {
  alert('Language toggle functionality to be implemented')
  closeMobileMenu()
}

const handleProfile = () => {
  alert('Profile page to be implemented')
  closeMobileMenu()
}

const handleWishlist = () => {
  alert('Wishlist page to be implemented')
  closeMobileMenu()
}

onMounted(() => {
  const menuToggler = document.querySelector('[data-bs-target="#navbarMainMobile"]')
  if (menuToggler) {
    menuToggler.addEventListener('click', (e) => {
      e.preventDefault()
      e.stopPropagation()
      openMobileMenu()
    })
  }
})
</script>

<style scoped>
.mobile-menu-overlay {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 999;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.mobile-menu-overlay.active {
  display: block;
  opacity: 1;
}

.mobile-menu {
  position: fixed;
  top: 0;
  left: -300px;
  width: 280px;
  height: 100%;
  background-color: white;
  z-index: 1000;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
  transition: left 0.3s ease;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.mobile-menu.active {
  left: 0;
}

.mobile-menu-close {
  position: absolute;
  top: 15px;
  right: 15px;
  background: none;
  border: none;
  font-size: 28px;
  color: #333;
  cursor: pointer;
  z-index: 1001;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.mobile-menu-content {
  padding: 60px 20px 30px;
  flex: 1;
}

.mobile-menu-section {
  margin-bottom: 30px;
  border-bottom: 1px solid #eee;
  padding-bottom: 20px;
}

.mobile-menu-section:last-child {
  border-bottom: none;
}

.mobile-menu-title {
  font-size: 1rem;
  font-weight: 600;
  color: #666;
  margin-bottom: 15px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.mobile-menu-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.mobile-menu-list li {
  margin-bottom: 10px;
}

.mobile-menu-link {
  display: flex;
  align-items: center;
  padding: 12px 15px;
  color: #333;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.2s ease;
  background: none;
  border: none;
  width: 100%;
  text-align: left;
  font-size: 1rem;
}

.mobile-menu-link:hover {
  background-color: #f8f9fa;
  color: #000;
}

.mobile-menu-link i {
  font-size: 1.2rem;
  width: 24px;
  color: #666;
}

.mobile-menu-badge {
  margin-left: auto;
  background-color: #dc3545;
  color: white;
  font-size: 0.8rem;
  padding: 2px 8px;
  border-radius: 10px;
  font-weight: 600;
}

.logo-img {
  height: 100px;
  width: auto;
}

.icon-img {
  width: 22px;
  height: 22px;
}

.search-icon {
  width: 18px;
  height: 18px;
}

.nav-link {
  color: #333 !important;
  font-weight: 500;
  transition: color 0.2s ease;
}

.nav-link:hover {
  color: #666 !important;
}

.btn-link {
  color: #333 !important;
  font-weight: bold;
}

.btn-link:hover {
  color: #666 !important;
  text-decoration: none;
}

.py-1 {
  padding-top: 0.4rem !important;
  padding-bottom: 0.4rem !important;
}

.container {
  max-width: 1200px;
}

@media (max-width: 991.98px) {
  .logo-img {
    height: 80px;
  }
  
  .search-container {
    width: 100%;
    margin: 15px 0;
    order: 4;
  }
  
  .header-icons {
    margin-left: auto;
  }
  
  #navbarCategories {
    display: none !important;
  }
}

@media (max-width: 767.98px) {
  .logo-img {
    height: 70px;
  }
  
  .header-icons {
    gap: 15px;
  }
  
  .icon-img {
    width: 20px;
    height: 20px;
  }
}

@media (max-width: 575.98px) {
  .logo-img {
    height: 60px;
  }
  
  .header-icons {
    gap: 10px;
  }
  
  .icon-img {
    width: 18px;
    height: 18px;
  }
  
  .mobile-menu {
    width: 260px;
  }
}
</style>