<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Mock missions data
const missions = ref([
  {
    id: 1,
    title: 'Captura Inicial',
    description: 'Captura tu primer Pokémon salvaje',
    progress: 100,
    reward: 'Poké Ball x5',
    completed: true,
    zone: 'Bosque Verdoso',
  },
  {
    id: 2,
    title: 'Entrenador Novato',
    description: 'Gana 3 batallas contra otros entrenadores',
    progress: 60,
    reward: 'Poción x3',
    completed: false,
    zone: 'Bosque Verdoso',
  },
  {
    id: 3,
    title: 'Explorador Ardiente',
    description: 'Visita todos los puntos de interés en la Colina Ardiente',
    progress: 25,
    reward: 'Mapa de Tesoros',
    completed: false,
    zone: 'Colina Ardiente',
  },
  {
    id: 4,
    title: 'Maestro Acuático',
    description: 'Captura 10 Pokémon de tipo Agua',
    progress: 40,
    reward: 'Super Ball x3',
    completed: false,
    zone: 'Ciudad Lago',
  },
  {
    id: 5,
    title: 'Desafío Final',
    description: 'Derrota al Campeón en el Templo Final',
    progress: 0,
    reward: 'Medalla Maestra',
    completed: false,
    zone: 'Templo Final',
  },
])

function backToMap() {
  router.push('/map')
}

function claimReward(missionId: number) {
  const mission = missions.value.find((m) => m.id === missionId)
  if (mission && mission.progress === 100 && !mission.completed) {
    mission.completed = true
    alert(`¡Recompensa reclamada: ${mission.reward}!`)
  }
}
</script>

<template>
  <div class="missions-background">
    <div class="stars"></div>
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>
    <div class="grid-pattern"></div>

    <div class="content-wrapper">
      <header class="missions-header">
        <button class="back-btn" @click="backToMap">← Volver al Mapa</button>
        <h1 class="missions-title">📋 Centro de Misiones</h1>
      </header>

      <div class="missions-content">
        <div class="missions-stats">
          <div class="stat-card">
            <div class="stat-number">{{ missions.filter((m) => m.completed).length }}</div>
            <div class="stat-label">Completadas</div>
          </div>
          <div class="stat-card">
            <div class="stat-number">
              {{ missions.filter((m) => m.progress > 0 && !m.completed).length }}
            </div>
            <div class="stat-label">En Progreso</div>
          </div>
          <div class="stat-card">
            <div class="stat-number">
              {{ Math.round(missions.reduce((acc, m) => acc + m.progress, 0) / missions.length) }}%
            </div>
            <div class="stat-label">Progreso Total</div>
          </div>
        </div>

        <div class="missions-list">
          <div
            v-for="mission in missions"
            :key="mission.id"
            class="mission-card"
            :class="{
              completed: mission.completed,
              active: mission.progress > 0 && !mission.completed,
            }"
          >
            <div class="mission-header">
              <div class="mission-icon">
                {{ mission.completed ? '✅' : mission.progress > 0 ? '🔄' : '⏳' }}
              </div>
              <div class="mission-info">
                <h3>{{ mission.title }}</h3>
                <p class="mission-zone">{{ mission.zone }}</p>
              </div>
            </div>

            <p class="mission-description">{{ mission.description }}</p>

            <div class="mission-progress">
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: mission.progress + '%' }"></div>
              </div>
              <span class="progress-text">{{ mission.progress }}%</span>
            </div>

            <div class="mission-footer">
              <div class="mission-reward">
                <span class="reward-icon">🎁</span>
                {{ mission.reward }}
              </div>
              <button
                v-if="mission.progress === 100 && !mission.completed"
                class="claim-btn"
                @click="claimReward(mission.id)"
              >
                Reclamar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.missions-background {
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, #0a0e27 0%, #1a1a3e 50%, #0d0d2b 100%);
  position: relative;
  overflow: hidden;
  padding: 20px;
}

.content-wrapper {
  position: relative;
  z-index: 3;
  max-width: 1000px;
  margin: 0 auto;
}

.missions-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
}

.back-btn {
  padding: 10px 16px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateX(-2px);
}

.missions-title {
  font-size: 36px;
  font-weight: 900;
  color: #ffd700;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
  margin: 0;
}

.missions-content {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.missions-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
}

.stat-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  backdrop-filter: blur(10px);
}

.stat-number {
  font-size: 32px;
  font-weight: 900;
  color: #ffd700;
  margin-bottom: 8px;
}

.stat-label {
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.missions-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.mission-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 20px;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

.mission-card:hover {
  background: rgba(255, 255, 255, 0.08);
  transform: translateY(-2px);
}

.mission-card.completed {
  border-color: rgba(102, 187, 106, 0.3);
  background: rgba(102, 187, 106, 0.05);
}

.mission-card.active {
  border-color: rgba(255, 193, 7, 0.3);
  background: rgba(255, 193, 7, 0.05);
}

.mission-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.mission-icon {
  font-size: 24px;
}

.mission-info h3 {
  margin: 0;
  color: #fff;
  font-size: 18px;
}

.mission-zone {
  margin: 2px 0 0 0;
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.mission-description {
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 16px;
  line-height: 1.4;
}

.mission-progress {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.progress-bar {
  flex: 1;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #ffd700, #ffb347);
  border-radius: 4px;
  transition: width 0.3s ease;
}

.mission-card.completed .progress-fill {
  background: linear-gradient(90deg, #66bb6a, #4caf50);
}

.progress-text {
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  font-weight: 600;
  min-width: 40px;
  text-align: right;
}

.mission-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.mission-reward {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #ffd700;
  font-weight: 600;
}

.reward-icon {
  font-size: 16px;
}

.claim-btn {
  padding: 8px 16px;
  background: linear-gradient(90deg, #ffd700, #ffb347);
  border: none;
  border-radius: 6px;
  color: #2b2b2b;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
}

.claim-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(255, 193, 7, 0.4);
}

/* Background elements */
.stars {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image:
    radial-gradient(2px 2px at 20px 30px, #eee, rgba(0, 0, 0, 0)),
    radial-gradient(2px 2px at 60px 70px, #fff, rgba(0, 0, 0, 0));
  background-repeat: repeat;
  background-size: 200px 200px;
  animation: twinkle 3s infinite;
  z-index: 1;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(40px);
  opacity: 0.4;
  z-index: 2;
  animation: float 8s ease-in-out infinite;
}

.orb-1 {
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(255, 193, 7, 0.3), transparent);
  top: 20%;
  left: 20%;
}

.orb-2 {
  width: 150px;
  height: 150px;
  background: radial-gradient(circle, rgba(66, 187, 106, 0.3), transparent);
  bottom: 30%;
  right: 25%;
  animation: float 10s ease-in-out infinite reverse;
}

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
      rgba(255, 255, 255, 0.02) 25%,
      rgba(255, 255, 255, 0.02) 26%,
      transparent 27%
    ),
    linear-gradient(
      90deg,
      transparent 24%,
      rgba(255, 255, 255, 0.02) 25%,
      rgba(255, 255, 255, 0.02) 26%,
      transparent 27%
    );
  background-size: 40px 40px;
  z-index: 1;
  opacity: 0.2;
}

@keyframes twinkle {
  0%,
  100% {
    opacity: 0.3;
  }
  50% {
    opacity: 0.7;
  }
}

@keyframes float {
  0%,
  100% {
    transform: translate(0, 0);
  }
  33% {
    transform: translate(20px, -20px);
  }
  66% {
    transform: translate(-20px, 20px);
  }
}

/* Responsive */
@media (max-width: 768px) {
  .missions-stats {
    grid-template-columns: 1fr;
  }

  .missions-title {
    font-size: 28px;
  }

  .mission-card {
    padding: 16px;
  }

  .mission-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}

@media (max-width: 480px) {
  .missions-background {
    padding: 10px;
  }

  .missions-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .missions-title {
    font-size: 24px;
  }

  .stat-card {
    padding: 16px;
  }

  .stat-number {
    font-size: 24px;
  }
}
</style>
