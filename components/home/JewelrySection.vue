<template>
  <section class="jewelry-section">
    <div class="position-relative">
      <div 
        class="jewelry-bg"
        style="background-image: url('/images/Jewelry.jpg')"
      ></div>
      
      <div class="container position-relative">
        <div class="row min-vh-60 align-items-end">
          <div class="col-lg-5 text-white">
            <div class="jewelry-content">
              <NuxtLink 
                to="/categories/jewelery"
                class="jewelry-btn"
              >
                    SEE MORE
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
      
      <div class="particles">
        <div class="particle"></div>
        <div class="particle"></div>
        <div class="particle"></div>
        <div class="particle"></div>
        <div class="particle"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>

<style scoped>
.jewelry-section {
  position: relative;
  overflow: hidden;
}

.jewelry-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: 1;
}

.jewelry-bg::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    rgba(0, 0, 0, 0.7) 0%,
    rgba(0, 0, 0, 0.3) 50%,
    transparent 100%
  );
  z-index: 2;
}

.min-vh-60 {
  min-height: 600px;
}

.jewelry-content {
  position: relative;
  z-index: 5;
  padding-bottom: 60px;
  padding-left: 10px;
}

.jewelry-btn {
  background-image: url('/images/Bottun_White.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  color: #333;
  border: none;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 40px;
  width: 60%;
  max-width: 350px;
  height: 70px;
  cursor: pointer;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.jewelry-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.1);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.5s ease;
  z-index: 1;
}

.jewelry-btn:hover::before {
  transform: scaleX(1);
  transform-origin: left;
}

.jewelry-btn:hover {
  transform: translateY(-5px) scale(1.02);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3);
}

.btn-text {
  position: relative;
  z-index: 2;
  margin-left: 5px;
  text-align: left;
  flex-grow: 1;
  font-size: 1.1rem;
  line-height: 1.3;
}

.btn-icon {
  position: relative;
  z-index: 2;
  font-size: 1.5rem;
  transition: transform 0.4s ease;
  margin-right: 10px;
}

.jewelry-btn:hover .btn-icon {
  transform: translateX(8px);
}

@keyframes subtleGlow {
  0%, 100% {
    box-shadow: 0 5px 15px rgba(255, 255, 255, 0.1);
  }
  50% {
    box-shadow: 0 5px 25px rgba(255, 255, 255, 0.3);
  }
}

.jewelry-btn {
  animation: subtleGlow 3s ease-in-out infinite;
}

.particles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  pointer-events: none;
}

.particle {
  position: absolute;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  animation: float 8s infinite ease-in-out;
}

.particle:nth-child(1) {
  width: 4px;
  height: 4px;
  top: 20%;
  left: 15%;
  animation-delay: 0s;
}

.particle:nth-child(2) {
  width: 3px;
  height: 3px;
  top: 60%;
  left: 25%;
  animation-delay: 1s;
}

.particle:nth-child(3) {
  width: 5px;
  height: 5px;
  top: 40%;
  left: 35%;
  animation-delay: 2s;
}

.particle:nth-child(4) {
  width: 4px;
  height: 4px;
  top: 70%;
  left: 20%;
  animation-delay: 3s;
}

.particle:nth-child(5) {
  width: 3px;
  height: 3px;
  top: 30%;
  left: 30%;
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.3;
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
    opacity: 0.7;
  }
}

@media (max-width: 992px) {
  .jewelry-content {
    padding-bottom: 60px;
    padding-left: 15px;
  }
  
  .jewelry-btn {
    max-width: 300px;
    height: 65px;
    padding: 18px 35px;
  }
  
  .btn-text {
    font-size: 1rem;
  }
}

@media (max-width: 768px) {
  .min-vh-60 {
    min-height: 400px;
  }
  
  .jewelry-content {
    padding-bottom: 50px;
    padding-left: 10px;
  }
  
  .jewelry-btn {
    max-width: 280px;
    height: 60px;
    padding: 16px 30px;
  }
  
  .btn-text {
    font-size: 0.95rem;
  }
  
  .btn-icon {
    font-size: 1.3rem;
  }
}

@media (max-width: 576px) {
  .min-vh-60 {
    min-height: 350px;
  }
  
  .jewelry-content {
    padding-bottom: 40px;
    padding-left: 0;
    text-align: center;
  }
  
  .jewelry-btn {
    max-width: 250px;
    height: 55px;
    padding: 14px 25px;
    margin: 0 auto;
  }
  
  .btn-text {
    font-size: 0.9rem;
    margin-left: 5px;
  }
  
  .btn-icon {
    font-size: 1.2rem;
    margin-right: 5px;
  }
  
  .particle {
    display: none; 
  }
}
</style>