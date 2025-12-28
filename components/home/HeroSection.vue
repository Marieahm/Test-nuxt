<template>
  <section class="hero-section">
    <div class="hero-slider">
      <div class="slides-container" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
        <div v-for="(slide, index) in slides" :key="index" class="hero-slide">
          <div class="position-relative">
            <div class="hero-bg"></div>
            <div class="container position-relative">
              <div class="row min-vh-50 align-items-center">
                <div class="col-lg-6 text-white">
                  <div class="hero-content">
                    <h1 class="display-4 fw-bold mb-3">{{ slide.title }}</h1>
                    <p class="lead mb-4">
                      {{ slide.line1 }}<br>{{ slide.line2 }}
                    </p>
                    <NuxtLink :to="slide.link" class="btn-custom btn-lg px-5 py-3 fw-bold">
                      SHOP NOW
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="indicators-container">
      <div class="container">
        <div class="indicators">
          <button 
            v-for="n in 5" 
            :key="n"
            class="indicator-rect"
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
import { ref, onMounted, onUnmounted } from 'vue'

const currentSlide = ref(0)
const totalSlides = 5
let autoSlideInterval = null

const slides = [
  {
    title: "SALE",
    line1: "ACCESS A LIMITED SELECTION",
    line2: "WITH UP TO 70% OFF",
    link: "/categories/electronics"
  },
  {
    title: "BRAND NEW",
    line1: "DISCOVER LATEST COLLECTION",
    line2: "STYLES FOR EVERY SEASON",
    link: "/categories/jewelery"
  },
  {
    title: "THE BEST ",
    line1: "TOP RATED PRODUCTS",
    line2: "LOVED BY OUR CUSTOMERS",
    link: "/categories/men's clothing"
  },
  {
    title: "PREMIUM ",
    line1: "EXCLUSIVE LUXURY ITEMS",
    line2: "CURATED FOR YOU",
    link: "/categories/women's clothing"
  },
  {
    title: "LIMITED ",
    line1: "SPECIAL DISCOUNTED ITEMS",
    line2: "HURRY WHILE STOCKS LAST",
    link: "/categories"
  }
]

const goToSlide = (slideIndex) => {
  currentSlide.value = slideIndex
  resetAutoSlide()
}

const startAutoSlide = () => {
  autoSlideInterval = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % totalSlides
  }, 6000)
}

const resetAutoSlide = () => {
  if (autoSlideInterval) {
    clearInterval(autoSlideInterval)
    startAutoSlide()
  }
}

onMounted(() => {
  startAutoSlide()
})

onUnmounted(() => {
  if (autoSlideInterval) {
    clearInterval(autoSlideInterval)
  }
})
</script>

<style scoped>
.hero-section {
  position: relative;
  overflow: hidden;
}

.hero-slider {
  position: relative;
  overflow: hidden;
  height: 500px;
}

.slides-container {
  display: flex;
  height: 100%;
  transition: transform 0.6s ease-in-out;
}

.hero-slide {
  min-width: 100%;
  height: 100%;
  position: relative;
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url('/images/Header.jpg') center/cover;
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  color: black;
}

.min-vh-50 {
  min-height: 500px;
}

.btn-custom {
  background: url('/images/Bottun.png') center/cover;
  color: white;
  width: 35%;
  border: none;
  text-decoration: none;
  display: inline-block;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-custom:hover {
  opacity: 0.9;
  transform: scale(1.02);
}

.indicators-container {
  position: relative;
  padding: 20px 0;
  background: transparent;
}

.indicators {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin: 0;
  padding: 0;
}

.indicator-rect {
  width: 30px;
  height: 3px;
  background: rgba(0, 0, 0, 0.2);
  border: none;
  cursor: pointer;
  padding: 0;
  transition: all 0.3s ease;
  position: relative;
}

.indicator-rect:hover {
  background: rgba(0, 0, 0, 0.4);
  transform: scaleY(1.3);
}

.indicator-rect.active {
  background: #000;
}

.indicator-rect.active::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #000;
  animation: loading 2s linear infinite;
}

@keyframes loading {
  0% { width: 0%; }
  100% { width: 100%; }
}

@media (max-width: 768px) {
  .min-vh-50 {
    min-height: 400px;
  }
  
  .hero-slider {
    height: 400px;
  }
  
  .hero-content h1 {
    font-size: 2rem !important;
  }
  
  .hero-content p {
    font-size: 1rem !important;
  }
  
  .btn-custom {
    width: 60%;
  }
  
  .indicators-container {
    padding: 15px 0;
  }
  
  .indicators {
    gap: 15px;
  }
  
  .indicator-rect {
    width: 60px;
    height: 5px;
  }
}

@media (max-width: 576px) {
  .hero-slider {
    height: 350px;
  }
  
  .min-vh-50 {
    min-height: 350px;
  }
  
  .btn-custom {
    width: 80%;
    padding: 12px 20px !important;
    font-size: 1rem !important;
  }
  
  .indicators-container {
    padding: 10px 0;
  }
  
  .indicators {
    gap: 10px;
  }
  
  .indicator-rect {
    width: 40px;
    height: 4px;
  }
  
  .indicator-rect.active {
    transform: scaleY(1.3);
  }
}
</style>