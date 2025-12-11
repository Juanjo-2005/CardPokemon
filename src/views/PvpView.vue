<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Mock PvP data
const availableOpponents = ref([
  { id: 1, name: 'DragonMaster99', level: 45, winRate: '78%', status: 'Buscando' },
  { id: 2, name: 'WaterQueen', level: 42, winRate: '82%', status: 'En combate' },
  { id: 3, name: 'FireStorm', level: 48, winRate: '65%', status: 'Buscando' },
  { id: 4, name: 'ElectricSoul', level: 41, winRate: '71%', status: 'Buscando' },
  { id: 5, name: 'GrassWhisper', level: 44, winRate: '69%', status: 'Ausente' },
])

const playerStats = {
  level: 38,
  winRate: '74%',
  rank: 'Entrenador Experto',
  wins: 127,
  losses: 45,
}

function challengeOpponent(opponentId: number) {
  const opponent = availableOpponents.value.find((o) => o.id === opponentId)
  if (opponent && opponent.status === 'Buscando') {
    alert(`¡Desafiando a ${opponent.name}! (Funcionalidad próximamente)`)
  }
}

function quickMatch() {
  const available = availableOpponents.value.filter((o) => o.status === 'Buscando')
  if (available.length > 0) {
    const randomOpponent = available[Math.floor(Math.random() * available.length)]
    alert(`¡Partida rápida contra ${randomOpponent.name}! (Funcionalidad próximamente)`)
  } else {
    alert('No hay oponentes disponibles en este momento.')
  }
}

function backToMap() {
  router.push('/map')
}
</script>

<template>
  <div class="pvp-background">
    <div class="stars"></div>
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>
    <div class="grid-pattern"></div>

    <div class="content-wrapper">
      <header class="pvp-header">
        <button class="back-btn" @click="backToMap">← Volver al Mapa</button>
        <h1 class="pvp-title">⚔️ Arena PvP</h1>
      </header>

      <div class="pvp-content">
        <!-- Player Stats -->
        <section class="player-stats">
          <h2>📊 Tus Estadísticas</h2>
          <div class="stats-grid">
            <div class="stat-item">
              <div class="stat-value">{{ playerStats.level }}</div>
              <div class="stat-label">Nivel</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ playerStats.winRate }}</div>
              <div class="stat-label">Tasa de Victoria</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ playerStats.rank }}</div>
              <div class="stat-label">Rango</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">
                {{ playerStats.wins }}/{{ playerStats.wins + playerStats.losses }}
              </div>
              <div class="stat-label">Victorias/Derrotas</div>
            </div>
          </div>
        </section>

        <!-- Quick Match -->
        <section class="quick-match">
          <button class="quick-match-btn" @click="quickMatch">
            <div class="match-icon">⚡</div>
            <div class="match-text">
              <h3>Partida Rápida</h3>
              <p>Encuentra un oponente automáticamente</p>
            </div>
          </button>
        </section>

        <!-- Available Opponents -->
        <section class="opponents-section">
          <h2>👥 Oponentes Disponibles</h2>
          <div class="opponents-list">
            <div
              v-for="opponent in availableOpponents"
              :key="opponent.id"
              class="opponent-card"
              :class="{
                available: opponent.status === 'Buscando',
                busy: opponent.status !== 'Buscando',
              }"
            >
              <div class="opponent-avatar">{{ opponent.name.charAt(0) }}</div>
              <div class="opponent-info">
                <h3>{{ opponent.name }}</h3>
                <div class="opponent-details">
                  <span class="level">Nivel {{ opponent.level }}</span>
                  <span class="win-rate">{{ opponent.winRate }} victorias</span>
                </div>
              </div>
              <div class="opponent-status">
                <span class="status-badge" :class="opponent.status.toLowerCase().replace(' ', '-')">
                  {{ opponent.status }}
                </span>
                <button
                  v-if="opponent.status === 'Buscando'"
                  class="challenge-btn"
                  @click="challengeOpponent(opponent.id)"
                >
                  Desafiar
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- Coming Soon Notice -->
        <section class="coming-soon">
          <div class="notice-card">
            <div class="notice-icon">🚧</div>
            <div class="notice-content">
              <h3>Próximamente</h3>
              <p>
                El sistema completo de combate PvP estará disponible en futuras actualizaciones.
                Incluye:
              </p>
              <ul>
                <li>Combates en tiempo real</li>
                <li>Sistema de rangos y recompensas</li>
                <li>Torneos semanales</li>
                <li>Estadísticas detalladas</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pvp-background {
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, #2c1810 0%, #1a0f08 50%, #0d0d0b 100%);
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

.pvp-header {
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

.pvp-title {
  font-size: 36px;
  font-weight: 900;
  color: #ff6b4a;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
  margin: 0;
}

.pvp-content {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

/* Player Stats */
.player-stats {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 24px;
  backdrop-filter: blur(10px);
}

.player-stats h2 {
  color: #fff;
  margin: 0 0 20px 0;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
}

.stat-item {
  text-align: center;
}

.stat-value {
  font-size: 28px;
  font-weight: 900;
  color: #ff6b4a;
  margin-bottom: 8px;
}

.stat-label {
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* Quick Match */
.quick-match {
  display: flex;
  justify-content: center;
}

.quick-match-btn {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 32px;
  background: linear-gradient(135deg, #ff6b4a, #ff5722);
  border: none;
  border-radius: 16px;
  color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 16px rgba(255, 107, 74, 0.3);
}

.quick-match-btn:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(255, 107, 74, 0.5);
}

.match-icon {
  font-size: 32px;
}

.match-text h3 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
}

.match-text p {
  margin: 4px 0 0 0;
  opacity: 0.9;
  font-size: 14px;
}

/* Opponents */
.opponents-section {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 24px;
  backdrop-filter: blur(10px);
}

.opponents-section h2 {
  color: #fff;
  margin: 0 0 20px 0;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
}

.opponents-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.opponent-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  transition: all 0.3s ease;
}

.opponent-card.available:hover {
  background: rgba(255, 107, 74, 0.1);
  transform: translateY(-2px);
}

.opponent-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ff6b4a, #ff5722);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: #fff;
  font-size: 18px;
}

.opponent-info h3 {
  margin: 0;
  color: #fff;
  font-size: 16px;
}

.opponent-details {
  display: flex;
  gap: 12px;
  margin-top: 4px;
}

.level,
.win-rate {
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
}

.opponent-status {
  margin-left: auto;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.status-badge {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 10px;
  font-weight: bold;
  text-transform: uppercase;
}

.status-badge.buscando {
  background: #66bb6a;
  color: #fff;
}

.status-badge.en-combate {
  background: #ff6b4a;
  color: #fff;
}

.status-badge.ausente {
  background: #666;
  color: #ccc;
}

.challenge-btn {
  padding: 6px 12px;
  background: linear-gradient(90deg, #ff6b4a, #ff5722);
  border: none;
  border-radius: 6px;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.challenge-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(255, 107, 74, 0.4);
}

/* Coming Soon */
.coming-soon {
  display: flex;
  justify-content: center;
}

.notice-card {
  max-width: 600px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 24px;
  backdrop-filter: blur(10px);
  text-align: center;
}

.notice-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.notice-content h3 {
  color: #ffd700;
  margin: 0 0 12px 0;
  font-size: 24px;
}

.notice-content p {
  color: rgba(255, 255, 255, 0.8);
  margin: 0 0 16px 0;
  line-height: 1.5;
}

.notice-content ul {
  text-align: left;
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
  padding-left: 20px;
}

.notice-content li {
  margin-bottom: 8px;
}

/* Background elements */
.stars {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image:
    radial-gradient(2px 2px at 20px 30px, #ff6b4a, rgba(0, 0, 0, 0)),
    radial-gradient(2px 2px at 60px 70px, #ff5722, rgba(0, 0, 0, 0));
  background-repeat: repeat;
  background-size: 200px 200px;
  animation: twinkle 3s infinite;
  z-index: 1;
  opacity: 0.3;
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
  width: 250px;
  height: 250px;
  background: radial-gradient(circle, rgba(255, 107, 74, 0.3), transparent);
  top: 15%;
  left: 15%;
}

.orb-2 {
  width: 180px;
  height: 180px;
  background: radial-gradient(circle, rgba(255, 87, 34, 0.3), transparent);
  bottom: 25%;
  right: 20%;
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
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .opponent-card {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .opponent-status {
    margin-left: 0;
    align-items: center;
    width: 100%;
  }

  .pvp-title {
    font-size: 28px;
  }
}

@media (max-width: 480px) {
  .pvp-background {
    padding: 10px;
  }

  .pvp-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .pvp-title {
    font-size: 24px;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .quick-match-btn {
    flex-direction: column;
    text-align: center;
    gap: 12px;
  }

  .notice-card {
    padding: 20px;
  }
}
</style>
