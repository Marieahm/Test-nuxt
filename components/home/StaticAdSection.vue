<template>
  <section class="static-ad-section">
    <div class="static-ad-container">
      <div 
        class="static-ad-bg"
        style="background-image: url('/images/ad.jpg')"
      ></div>
      
      <div class="floating-gems">
        <div 
          v-for="n in 15" 
          :key="n" 
          class="gem"
          :style="getGemStyle(n)"
        ></div>
      </div>
    </div>
  </section>
</template>

<script setup>
const getGemStyle = (index) => {
  const top = Math.random() * 80 + 10; 
  const left = Math.random() * 80 + 10; 
  
  return {
    top: `${top}%`,
    left: `${left}%`,
    width: `${Math.random() * 15 + 8}px`, 
    height: `${Math.random() * 15 + 8}px`, 
    animationDelay: `${Math.random() * 3}s`,
    animationDuration: `${Math.random() * 8 + 12}s` 
  }
}
</script>

<style scoped>
.static-ad-section {
  width: 100%;
  min-height: 500px;
  position: relative;
  cursor: pointer;
  overflow: hidden;
  margin: 0;
  padding: 0;
}

.static-ad-container {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 600px;
}

.static-ad-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  min-height: 200px;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-color: #f5f5f5; 
  z-index: 1;
}

.static-ad-bg::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to bottom right,
    rgba(0, 0, 0, 0.1) 0%,
    rgba(0, 0, 0, 0.05) 50%,
    transparent 100%
  );
  z-index: 2;
}

.static-ad-section:hover .static-ad-bg::before {
  background: linear-gradient(
    to bottom right,
    rgba(212, 175, 55, 0.15) 0%,
    rgba(0, 0, 0, 0.1) 50%,
    rgba(212, 175, 55, 0.05) 100%
  );
}

.static-ad-section:hover {
  box-shadow: 
    inset 0 0 80px rgba(0, 0, 0, 0.377),
    0 0 40px rgba(212, 177, 60, 0.411);
}

.floating-gems {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 3;
  pointer-events: none;
}

.gem {
  position: absolute;
  background: linear-gradient(
    135deg,
    #D4AF37 0%,
    #FFD700 40%,
    #FFF8DC 80%,
    #D4AF37 100%
  );
  border-radius: 50%;
  filter: 
    drop-shadow(0 0 3px rgba(212, 175, 55, 0.7))
    drop-shadow(0 0 5px rgba(212, 175, 55, 0.5));
  opacity: 0;
  animation: floatGem ease-in-out infinite;
  transform-origin: center;
  will-change: transform, opacity;
}

@keyframes floatGem {
  0% {
    transform: 
      translateY(0) 
      translateX(0) 
      rotate(0deg) 
      scale(0.6);
    opacity: 0;
  }
  15% {
    opacity: 0.9;
    transform: 
      translateY(-25px) 
      translateX(8px) 
      rotate(45deg) 
      scale(1);
  }
  30% {
    opacity: 1;
    transform: 
      translateY(-50px) 
      translateX(-5px) 
      rotate(90deg) 
      scale(1.1);
  }
  45% {
    opacity: 0.8;
    transform: 
      translateY(-75px) 
      translateX(12px) 
      rotate(135deg) 
      scale(0.9);
  }
  60% {
    opacity: 1;
    transform: 
      translateY(-100px) 
      translateX(-8px) 
      rotate(180deg) 
      scale(1.2);
  }
  75% {
    opacity: 0.7;
    transform: 
      translateY(-125px) 
      translateX(15px) 
      rotate(225deg) 
      scale(0.8);
  }
  90% {
    opacity: 0.5;
    transform: 
      translateY(-150px) 
      translateX(-10px) 
      rotate(270deg) 
      scale(0.7);
  }
  100% {
    transform: 
      translateY(-180px) 
      translateX(0) 
      rotate(360deg) 
      scale(0.6);
    opacity: 0;
  }
}

.gem::before {
  content: '';
  position: absolute;
  top: -3px;
  left: -3px;
  right: -3px;
  bottom: -3px;
  background: radial-gradient(
    circle at center,
    #D4AF37 0%,
    #FFD700 30%,
    transparent 70%
  );
  border-radius: 50%;
  z-index: -1;
  filter: blur(3px);
  opacity: 0;
  animation: gemGlow 3s ease-in-out infinite;
}

@keyframes gemGlow {
  0%, 100% {
    opacity: 0.2;
    transform: scale(0.9);
  }
  50% {
    opacity: 0.6;
    transform: scale(1.1);
  }
}

.static-ad-section::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    135deg,
    rgba(120, 120, 120, 0) 0%,
    rgba(120, 120, 120, 0.08) 50%,
    rgba(120, 120, 120, 0) 100%
  );
  z-index: 4;
  opacity: 0;
  transition: opacity 0.6s ease;
  pointer-events: none;
}

.static-ad-section:hover::after {
  opacity: 1;
}

@media (max-width: 992px) {
  .static-ad-section,
  .static-ad-container,
  .static-ad-bg {
    min-height: 450px;
  }
}

@media (max-width: 768px) {
  .static-ad-section,
  .static-ad-container,
  .static-ad-bg {
    min-height: 400px;
  }
  
  .gem {
    width: 6px !important;
    height: 6px !important;
  }
}

@media (max-width: 576px) {
  .static-ad-section,
  .static-ad-container,
  .static-ad-bg {
    min-height: 350px;
  }
  
  .floating-gems {
    display: none;
  }
}
</style>