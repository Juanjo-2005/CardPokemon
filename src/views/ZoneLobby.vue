<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const zoneId = route.params.id as string

// Mock data for zone-specific content
const zoneData = {
  z1: { name: 'Bosque Verdoso', color: '#66bb6a' },
  z2: { name: 'Colina Ardiente', color: '#ff6b4a' },
  z3: { name: 'Ciudad Lago', color: '#29b6f6' },
  z4: { name: 'Cueva Mística', color: '#ba68c8' },
  z5: { name: 'Templo Final', color: '#ffd700' },
}

const currentZone = zoneData[zoneId as keyof typeof zoneData] || { name: 'Zona Desconocida', color: '#666' }

// Mock NPCs
const npcs = [
  { id: 1, name: 'Profesor Oak', role: 'Guía', message: '¡Bienvenido a la zona! Aquí aprenderás mucho.' },
  { id: 2, name: 'Enfermera Joy', role: 'Curadora', message: '¿Necesitas curar a tus Pokémon?' },
  { id: 3, name: 'Líder de Gimnasio', role: 'Desafío', message: '¡Prepárate para el combate!' },
]

// Mock online trainers
const onlineTrainers = [
  { id: 1, name: 'Ash Ketchum', level: 25, status: 'Disponible' },
  { id: 2, name: 'Misty', level: 22, status: 'En combate' },
  { id: 3, name: 'Brock', level: 28, status: 'Disponible' },
  { id: 4, name: 'Gary Oak', level: 26, status: 'Ausente' },
]

// Mock missions
const missions = [
  { id: 1, title: 'Captura 5 Pokémon', progress: '3/5', reward: '100 XP' },
  { id: 2, title: 'Derrota al Líder', progress: 'Pendiente', reward: 'Medalla' },
  { id: 3, title: 'Explora la zona', progress: '75%', reward: 'Items raros' },
]

const selectedNpc = ref<number | null>(null)

function talkToNpc(npcId: number) {
  selectedNpc.value = npcId
  // In a real app, this would trigger dialogue or actions
}

function startCatching() {
  // Navigate to catching mini-game or screen
  alert('¡Iniciando captura de Pokémon!')
}

function challengeTrainer(trainerId: number) {
  // Start PvP battle
  alert(`¡Desafiando a ${onlineTrainers.find(t => t.id === trainerId)?.name}!`)
}

function viewMissions() {
  router.push('/missions')
}

function enterPvpArena() {
  router.push('/pvp')
}

function backToMap() {
  router.push('/map')
}
</script>

<template>
  <div class="zone-lobby" :style="{ background: `linear-gradient(135deg, ${currentZone.color}20 0%, #0a0e27 50%, ${currentZone.color}10 100%)` }">
    <div class="stars"></div>
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>
    <div class="grid-pattern"></div>

    <div class="content-wrapper">
      <header class="lobby-header">
        <button class="back-btn" @click="backToMap">← Volver al Mapa</button>
        <h1 class="zone-title" :style="{ color: currentZone.color }">
          {{ currentZone.name }}
        </h1>
      </header>

      <div class="lobby-grid">
        <!-- NPCs Section -->
        <section class="lobby-section npcs-section">
          <h2>🗣️ NPCs</h2>
          <div class="npcs-list">
            <div
              v-for="npc in npcs"
              :key="npc.id"
              class="npc-card"
              @click="talkToNpc(npc.id)"
