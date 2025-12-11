<template>
  <section class="interactive-map">
    <div class="map-intro">
      <h2>Introducción al Mapa Interactivo</h2>
      <p>
        Aquí se puede ver el estilo la sección de los mapas, sin decoración. Este se avanza por
        zonas, completa el objetivos y desbloquea la siguiente zona.
      </p>
    </div>

    <div class="map-layout">
      <div class="map-path">
        <button
          v-for="(zone, index) in zones"
          :key="zone.id"
          :class="[
            'zone',
            {
              unlocked: index <= unlockedIndex,
              active: index === activeIndex,
              completed: completed[index],
            },
          ]"
          :disabled="index > unlockedIndex"
          @click="selectZone(index)"
        >
          <div class="zone-number">{{ index + 1 }}</div>
          <div class="zone-title">{{ zone.title }}</div>
        </button>
      </div>

      <div class="map-details">
        <h3>{{ zones[activeIndex].title }}</h3>
        <p>{{ zones[activeIndex].description }}</p>
        <div class="map-actions">
          <button class="btn primary" @click="completeZone" :disabled="completed[activeIndex]">
            Marcar completada
          </button>
          <button class="btn" @click="resetMap">Reiniciar mapa</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

interface Zone {
  id: string
  title: string
  description: string
}

const zones: Zone[] = [
  { id: 'z1', title: 'Bosque Verdoso', description: 'Zona de introducción: aprende lo básico.' },
  { id: 'z2', title: 'Colina Ardiente', description: 'Enfrenta desafíos de fuego y destreza.' },
  { id: 'z3', title: 'Ciudad Lago', description: 'Prueba pruebas de agua y estrategia.' },
  { id: 'z4', title: 'Cueva Mística', description: 'Rompecabezas y encuentros inesperados.' },
  { id: 'z5', title: 'Templo Final', description: 'El desafío final: demuestra lo aprendido.' },
]

const unlockedIndex = ref(0)
const activeIndex = ref(0)
const completed = reactive<boolean[]>(zones.map(() => false))

function selectZone(i: number) {
  if (i <= unlockedIndex.value) {
    activeIndex.value = i
    // Navigate to zone lobby
    router.push('/zone/' + zones[i].id)
  }
}

function completeZone() {
  completed[activeIndex.value] = true
  // desbloquea la siguiente zona si existe
  if (activeIndex.value >= unlockedIndex.value && unlockedIndex.value < zones.length - 1) {
    unlockedIndex.value = activeIndex.value + 1
  }
}

function resetMap() {
  unlockedIndex.value = 0
  activeIndex.value = 0
  for (let i = 0; i < completed.length; i++) completed[i] = false
}
</script>

<style scoped>
.interactive-map {
  width: 100%;
  color: #f3f6ff;
  max-width: 1100px;
}
.map-intro h2 {
  margin: 0 0 8px 0;
  font-size: 24px;
  color: #fff7d6;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
}
.map-intro p {
  margin: 0 0 18px 0;
  color: rgba(255, 255, 255, 0.85);
}
.selected-header {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-top: 12px;
}
.selected-info {
  color: #e8f7ff;
}
.map-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 18px;
  align-items: start;
}
.map-path {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.zone {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  background: rgba(255, 255, 255, 0.03);
  color: #fff;
  text-align: left;
  cursor: pointer;
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background 0.18s ease;
}
.zone:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
.zone.unlocked {
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.03), rgba(255, 255, 255, 0.01));
}
.zone.active {
  transform: translateX(6px);
  border-color: rgba(255, 255, 255, 0.14);
}
.zone.completed {
  outline: 2px solid rgba(120, 220, 120, 0.12);
}
.zone-number {
  width: 38px;
  height: 38px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
}
.map-details {
  padding: 18px;
  border-radius: 12px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.03), rgba(255, 255, 255, 0.01));
  color: #fff;
}
.map-actions {
  margin-top: 14px;
  display: flex;
  gap: 8px;
}
.btn {
  padding: 8px 12px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
  border: none;
  cursor: pointer;
}
.btn.primary {
  background: linear-gradient(90deg, #ffd86b, #ffb347);
  color: #2b2b2b;
  font-weight: 700;
}

@media (max-width: 880px) {
  .map-layout {
    grid-template-columns: 1fr;
  }
  .map-path {
    flex-direction: row;
    overflow-x: auto;
    padding-bottom: 8px;
  }
  .zone {
    min-width: 180px;
    flex: 0 0 auto;
  }
}
</style>
