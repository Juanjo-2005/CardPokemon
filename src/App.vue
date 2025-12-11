<script setup lang="ts">
import { ref } from 'vue'
import PokemonCard from './components/PokemonCard.vue'
import InteractiveMap from './components/InteractiveMap.vue'

const selectedPokemon = ref<string | null>(null)
function handleSelect(name: string) {
  selectedPokemon.value = name
}
</script>

<template>
  <div class="pokemon-background">
    <div class="stars"></div>
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>
    <div class="orb orb-3"></div>
    <div class="grid-pattern"></div>

    
    <div class="content-wrapper">
      <h1 class="pokemon-title">
        <span class="title-text">⚡ Elige tu Pokémon ⚡</span>
        <div class="title-glow"></div>
      </h1>

      <div class="pokemon-container" v-if="!selectedPokemon">
        <PokemonCard
          nombre="Pikachu"
          sprite="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png"
          tipo="Eléctrico"
          @select="handleSelect"
        />

        <PokemonCard
          nombre="Charmander"
          sprite="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png"
          tipo="Fuego"
          @select="handleSelect"
        />

        <PokemonCard
          nombre="Bulbasaur"
          sprite="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png"
          tipo="Planta / Veneno"
          @select="handleSelect"
        />
      </div>

      <!-- Mapa interactivo: se muestra cuando se selecciona un Pokémon -->
      <InteractiveMap v-else :selectedPokemon="selectedPokemon" @back="selectedPokemon = null" />
    </div>
  </div>
  
</template>

<style scoped>


.pokemon-background {
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, #0a0e27 0%, #1a1a3e 50%, #0d0d2b 100%);
  position: relative;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
}

/* Contenedor de contenido */
.content-wrapper {
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  max-width: 1200px;
}

/* Título Pokémon */
.pokemon-title {
  font-size: 48px;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 2px;
  position: relative;
  text-align: center;
  margin: 0;
  animation: titlePulse 2s ease-in-out infinite;
}

.title-text {
  background: linear-gradient(135deg, #ffd700 0%, #ffed4e 50%, #ffc107 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 0 20px rgba(255, 193, 7, 0.6));
  position: relative;
  z-index: 2;
  display: inline-block;
}

.title-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 400px;
  height: 100px;
  background: radial-gradient(ellipse, rgba(255, 193, 7, 0.4), transparent);
  filter: blur(30px);
  animation: glowPulse 3s ease-in-out infinite;
  z-index: 1;
}

@keyframes titlePulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

@keyframes glowPulse {
  0%,
  100% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
}
/* Estrellas de fondo */
.stars {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image:
    radial-gradient(2px 2px at 20px 30px, #eee, rgba(0, 0, 0, 0)),
    radial-gradient(2px 2px at 60px 70px, #fff, rgba(0, 0, 0, 0)),
    radial-gradient(1px 1px at 50px 50px, #fff, rgba(0, 0, 0, 0)),
    radial-gradient(1px 1px at 130px 80px, #fff, rgba(0, 0, 0, 0)),
    radial-gradient(2px 2px at 90px 10px, #fff, rgba(0, 0, 0, 0));
  background-repeat: repeat;
  background-size: 200px 200px;
  animation: twinkle 3s infinite;
  z-index: 1;
}

@keyframes twinkle {
  0%,
  100% {
    opacity: 0.5;
  }
  50% {
    opacity: 1;
  }
}

/* Orbes flotantes estilo Pokémon */
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(40px);
  opacity: 0.6;
  z-index: 2;
  animation: float 6s ease-in-out infinite;
}

.orb-1 {
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, #ffb347, transparent);
  top: 10%;
  left: 10%;
  animation:
    float 8s ease-in-out infinite,
    pulse 4s ease-in-out infinite;
}

.orb-2 {
  width: 250px;
  height: 250px;
  background: radial-gradient(circle, #66bb6a, transparent);
  bottom: 20%;
  right: 15%;
  animation: float 10s ease-in-out infinite reverse;
}

.orb-3 {
  width: 280px;
  height: 280px;
  background: radial-gradient(circle, #42a5f5, transparent);
  top: 40%;
  right: 10%;
  animation: float 9s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translate(0, 0);
  }
  33% {
    transform: translate(30px, -30px);
  }
  66% {
    transform: translate(-30px, 30px);
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.6;
  }
  50% {
    opacity: 0.9;
  }
}

/* Grid pattern estilo Pokémon */
.grid-pattern {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image:
    linear-gradient(
      0deg,
      transparent 24%,
      rgba(255, 255, 255, 0.05) 25%,
      rgba(255, 255, 255, 0.05) 26%,
      transparent 27%,
      transparent 74%,
      rgba(255, 255, 255, 0.05) 75%,
      rgba(255, 255, 255, 0.05) 76%,
      transparent 77%,
      transparent
    ),
    linear-gradient(
      90deg,
      transparent 24%,
      rgba(255, 255, 255, 0.05) 25%,
      rgba(255, 255, 255, 0.05) 26%,
      transparent 27%,
      transparent 74%,
      rgba(255, 255, 255, 0.05) 75%,
      rgba(255, 255, 255, 0.05) 76%,
      transparent 77%,
      transparent
    );
  background-size: 50px 50px;
  z-index: 1;
  opacity: 0.3;
  animation: gridMove 20s linear infinite;
}

@keyframes gridMove {
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: 50px 50px;
  }
}

/* Contenedor de tarjetas */
.pokemon-container {
  display: flex;
  gap: 30px;
  justify-content: center;
  flex-wrap: wrap;
  position: relative;
  z-index: 3;
  max-width: 1200px;
}

/* Responsive */
@media (max-width: 768px) {
  .pokemon-background {
    padding: 20px 15px;
    min-height: 100vh;
  }

  .orb-1 {
    width: 200px;
    height: 200px;
  }

  .orb-2 {
    width: 180px;
    height: 180px;
  }

  .orb-3 {
    width: 190px;
    height: 190px;
  }

  .pokemon-container {
    gap: 20px;
  }

  .pokemon-title {
    font-size: 36px;
    letter-spacing: 1px;
  }

  .title-glow {
    width: 300px;
    height: 80px;
  }
}

@media (max-width: 480px) {
  .pokemon-background {
    padding: 15px 10px;
    min-height: 100vh;
  }

  .orb-1 {
    width: 150px;
    height: 150px;
  }

  .orb-2 {
    width: 140px;
    height: 140px;
  }

  .orb-3 {
    width: 130px;
    height: 130px;
  }

  .pokemon-container {
    gap: 15px;
  }

  .content-wrapper {
    gap: 30px;
  }

  .pokemon-title {
    font-size: 28px;
    letter-spacing: 0.5px;
  }

  .title-glow {
    width: 250px;
    height: 60px;
  }
}
</style>
