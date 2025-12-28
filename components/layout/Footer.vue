<template>
  <footer class="bg-black text-white py-5">
    <div class="container px-0">
      <div class="row justify-content-between">
        <div class="col-lg-2 col-md-3 mb-4" style="padding-left: 40px;">
          <div class="d-flex flex-column">
            <div class="mb-4">
              <NuxtLink to="/" class="navbar-brand d-block">
                <img 
                  src="/images/DEVELOPER_TEST-Logo.png" 
                  alt="Developer Test" 
                  height="100"
                  class="img-fluid"
                >
              </NuxtLink>
            </div>
           <div class="social-icons d-flex gap-3">
              <NuxtLink 
                to="https://facebook.com" 
                target="_blank" 
                class="social-icon"
                aria-label="Facebook"
              >
                <img 
                  src="/images/facebook_Gold.png" 
                  alt="Facebook" 
                  class="img-fluid"
                  style="height: 36px;"
                >
              </NuxtLink>
              
              <NuxtLink 
                to="https://instagram.com" 
                target="_blank" 
                class="social-icon"
                aria-label="Instagram"
              >
                <img 
                  src="/images/instagram_Gold.png" 
                  alt="Instagram" 
                  class="img-fluid"
                  style="height: 36px;"
                >
              </NuxtLink>
              
              <NuxtLink 
                to="https://twitter.com" 
                target="_blank" 
                class="social-icon"
                aria-label="Twitter"
              >
                <img 
                  src="/images/Twitter_Gold.png" 
                  alt="Twitter" 
                  class="img-fluid"
                  style="height: 36px;"
                >
              </NuxtLink>
              
              <NuxtLink 
                to="https://youtube.com" 
                target="_blank" 
                class="social-icon"
                aria-label="YouTube"
              >
                <img 
                  src="/images/Youtube_Gold.png" 
                  alt="YouTube" 
                  class="img-fluid"
                  style="height: 36px;"
                >
              </NuxtLink>
            </div>
          </div>
        </div>

        <div class="col-lg-4 col-md-6 mb-4">
          <div class="row">
            <div class="col-md-6 mb-4 mb-md-0">
              <h5 class="fw-bold mb-4 text-uppercase" style=" font-size: 1.2rem;"><NuxtLink to="/" class="text-white text-decoration-none hover-gold" style="font-size: 1.1rem;">
                    Home
                  </NuxtLink></h5>
              <ul class="list-unstyled">
              
                <li class="mb-3">
                  <NuxtLink to="/about" class="text-white text-decoration-none hover-gold" style="font-size: 1.1rem;">
                    About Us
                  </NuxtLink>
                </li>
                <li class="mb-3">
                  <NuxtLink to="/media" class="text-white text-decoration-none hover-gold" style="font-size: 1.1rem;">
                    Media Center
                  </NuxtLink>
                </li>
                <li class="mb-3">
                  <NuxtLink to="/contact" class="text-white text-decoration-none hover-gold" style="font-size: 1.1rem;">
                    Contact Us
                  </NuxtLink>
                </li>
              </ul>
            </div>
            
            <div class="col-md-6">
              <ul class="list-unstyled">
                <li class="mb-3">
                  <NuxtLink 
                    to="/categories/electronics" 
                    class="text-white text-decoration-none hover-gold" style="font-size: 1.1rem;"
                  >
                    Electronics
                  </NuxtLink>
                </li>
                <li class="mb-3">
                  <NuxtLink 
                    to="/categories/jewelery" 
                    class="text-white text-decoration-none hover-gold" style="font-size: 1.1rem;"
                  >
                    Jewelery
                  </NuxtLink>
                </li>
                <li class="mb-3">
                  <NuxtLink 
                    to="/categories/men's clothing" 
                    class="text-white text-decoration-none hover-gold" style="font-size: 1.1rem;"
                  >
                    Men's Clothing
                  </NuxtLink>
                </li>
                <li class="mb-3">
                  <NuxtLink 
                    to="/categories/women's clothing" 
                    class="text-white text-decoration-none hover-gold" style="font-size: 1.1rem;"
                  >
                    Women's Clothing
                  </NuxtLink>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div class="col-lg-3 col-md-3 mb-4 pe-0">
          <h5 class="fw-bold mb-4 text-uppercase" style=" font-size: 1.5rem;">Contact Us</h5>
          <ul class="list-unstyled">
            <li class="mb-3 d-flex align-items-center">
              <span class="text-light" style="font-size: 1.1rem;">+971 00 000 0000</span>
            </li>
            <li class="mb-3 d-flex align-items-center">
              <span class="text-light" style="font-size: 1.1rem;">+971 0 000 0000</span>
            </li>
            <li class="mb-3 d-flex align-items-center">
              <span class="text-light" style="font-size: 1.1rem;">info@sample.com</span>
            </li>
           
          </ul>
        </div>
      </div>
      
      <hr class="bg-white my-4" style="opacity: 0.2;">
      
      <div class="row">
        <div class="col-12 text-center">
          <p class="mb-0 text-light" style="opacity: 0.7; font-size: 1.1rem;">
            &copy; Developer Test 2024. All Rights Reserved.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>

<style scoped>
footer .container {
  max-width: 1300px;
}


.social-icons {
  width: 200%;
  margin-top: 15px;
}

.social-icon {
  transition: transform 0.3s ease, opacity 0.3s ease;
  opacity: 0.8;
}

.social-icon:hover {
  transform: translateY(-3px);
  opacity: 1;
}

.hover-gold {
  transition: color 0.3s ease;
}

.hover-gold:hover {
  color: #D4AF37 !important;
}

@media (max-width: 991.98px) {
  .col-lg-2, .col-lg-3, .col-lg-4 {
    padding-left: 15px !important;
    padding-right: 15px !important;
  }
  
  .col-lg-2 {
    padding-left: 15px !important;
  }
  
  .pe-0 {
    padding-right: 15px !important;
  }
  
  .col-md-6, .col-md-3 {
    width: 100%;
    text-align: center;
  }
  
  .social-icons {
    justify-content: center;
  }
  
  .navbar-brand {
    text-align: center;
  }
  
  .navbar-brand img {
    margin: 0 auto;
  }
  
  .col-md-6 .list-unstyled {
    display: inline-block;
    text-align: left;
  }
}

@media (max-width: 767.98px) {
  .row {
    text-align: center;
  }
  
  .col-md-6 {
    margin-bottom: 2rem;
  }
  
  .social-icons {
    justify-content: center;
  }
}

@media (max-width: 575.98px) {
  .navbar-brand img {
    height: 60px;
  }
  
  .social-icon img {
    height: 32px !important;
  }
  
  h5 {
    font-size: 1.1rem !important;
  }
  
  .text-light {
    font-size: 1rem !important;
  }
}
</style>