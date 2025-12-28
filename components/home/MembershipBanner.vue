<template>
  <section class="membership-banner">
    <div class="container">
      <div class="membership-content">
        <div class="membership-text">
          <h3 class="fw-bold mb-0 me-4">BECOME A MEMBER & GET 15% OFF</h3>
        </div>
        
        <div class="membership-button">
          <button 
            class="membership-btn"
          >
            SIGN UP FOR FREE
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>

</script>

<style scoped>
.membership-banner {
  background: linear-gradient(90deg, #FFD700 0%, #FFEC8B 100%);
  padding: 40px 0;
  position: relative;
  overflow: hidden;
  transition: all 0.4s ease;
}

.membership-banner::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    45deg,
    transparent 0%,
    rgba(255, 255, 255, 0.1) 50%,
    transparent 100%
  );
  transform: translateX(-100%);
  transition: transform 0.8s ease;
}

.membership-banner:hover::before {
  transform: translateX(100%);
}

.membership-banner:hover {
  background: linear-gradient(90deg, #FFC800 0%, #FFE55C 100%);
  box-shadow: 0 5px 20px rgba(255, 200, 0, 0.3);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px 20px;
}

.membership-content {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 30px;
  position: relative;
  z-index: 2;
}

.membership-text {
  text-align: center;
}

.membership-text h3 {
  font-size: 1.8rem;
  color: #000;
  text-shadow: 1px 1px 2px rgba(255, 255, 255, 0.8);
  letter-spacing: 0.5px;
  position: relative;
}

.membership-text h3::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 100%;
  height: 2px;
  background: rgba(0, 0, 0, 0.2);
  transform: scaleX(0);
  transition: transform 0.4s ease;
}

.membership-banner:hover .membership-text h3::after {
  transform: scaleX(1);
}

.membership-button {
  text-align: center;
}

.membership-btn {
  background-image: url('/images/Bottun.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  color: white;
  border: none;
  padding: 16px 60px 16px 0;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  min-width: 300px;
  min-height: 50px;

}

.membership-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.2) 50%,
    transparent 100%
  );
  transition: left 0.6s ease;
}

.membership-btn:hover::before {
  left: 100%;
}

.membership-btn:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 
    0 8px 25px rgba(0, 0, 0, 0.3),
    0 0 15px rgba(255, 255, 255, 0.3);
  filter: brightness(1.1);
}

.membership-btn:active {
  transform: translateY(-1px) scale(1.02);
  transition: transform 0.1s ease;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.membership-content {
  animation: fadeInUp 0.6s ease-out;
}

@media (max-width: 992px) {
  .membership-content {
    gap: 20px;
  }
  
  .membership-text h3 {
    font-size: 1.6rem;
  }
  
  .membership-btn {
    padding: 14px 35px;
    font-size: 1rem;
    min-width: 180px;
  }
}

@media (max-width: 768px) {
  .membership-banner {
    padding: 30px 0;
  }
  
  .membership-content {
    flex-direction: column;
    text-align: center;
    gap: 25px;
  }
  
  .membership-text {
    width: 100%;
  }
  
  .membership-text h3 {
    font-size: 1.4rem;
    margin-bottom: 10px !important;
  }
  
  .membership-button {
    width: 100%;
  }
  
  .membership-btn {
    padding: 12px 30px;
    font-size: 0.95rem;
    min-width: 160px;
  }
}

@media (max-width: 576px) {
  .membership-banner {
    padding: 25px 0;
  }
  
  .membership-text h3 {
    font-size: 1.2rem;
    letter-spacing: 0.3px;
  }
  
  .membership-btn {
    padding: 10px 25px;
    font-size: 0.9rem;
    min-width: 140px;
  }
}
</style>