<script setup lang="ts">
interface Props {
  nombre: string
  sprite: string
  tipo: string
}

const props = defineProps<Props>()
const emit = defineEmits<{ (e: 'select', payload: string): void }>()

// Función para obtener el color según el tipo de Pokémon
const getTypeColor = (tipo: string): { background: string; border: string; glow: string } => {
  const tipoLower = tipo.toLowerCase().trim()

  const colorMap: Record<string, { background: string; border: string; glow: string }> = {
    eléctrico: {
      background: 'linear-gradient(135deg, #fff9e6 0%, #ffe680 100%)',
      border: '#ffc107',
      glow: 'rgba(255, 193, 7, 0.3)',
    },
    fuego: {
      background: 'linear-gradient(135deg, #ffe6d5 0%, #ffb399 100%)',
      border: '#ff6b4a',
      glow: 'rgba(255, 107, 74, 0.3)',
    },
    'planta / veneno': {
      background: 'linear-gradient(135deg, #e6f5e6 0%, #a8e6a1 50%, #d8a8e6 100%)',
      border: '#66bb6a',
      glow: 'rgba(102, 187, 106, 0.3)',
    },
    agua: {
      background: 'linear-gradient(135deg, #e0f7ff 0%, #80deea 100%)',
      border: '#29b6f6',
      glow: 'rgba(41, 182, 246, 0.3)',
    },
    tierra: {
      background: 'linear-gradient(135deg, #f5e6cc 0%, #d2b48c 100%)',
      border: '#a1887f',
      glow: 'rgba(161, 136, 127, 0.3)',
    },
    roca: {
      background: 'linear-gradient(135deg, #d9d9d9 0%, #a6a6a6 100%)',
      border: '#757575',
      glow: 'rgba(117, 117, 117, 0.3)',
    },
    bicho: {
      background: 'linear-gradient(135deg, #f0f7d0 0%, #c5e1a5 100%)',
      border: '#9ccc65',
      glow: 'rgba(156, 204, 101, 0.3)',
    },
    fantasma: {
      background: 'linear-gradient(135deg, #f3e5f5 0%, #ce93d8 100%)',
      border: '#ba68c8',
      glow: 'rgba(186, 104, 200, 0.3)',
    },
    acero: {
      background: 'linear-gradient(135deg, #eceff1 0%, #b0bec5 100%)',
      border: '#90a4ae',
      glow: 'rgba(144, 164, 174, 0.3)',
    },
    volador: {
      background: 'linear-gradient(135deg, #e1f5ff 0%, #b3e5fc 100%)',
      border: '#4fc3f7',
      glow: 'rgba(79, 195, 247, 0.3)',
    },
    psíquico: {
      background: 'linear-gradient(135deg, #fce4ec 0%, #f48fb1 100%)',
      border: '#f06292',
      glow: 'rgba(240, 98, 146, 0.3)',
    },
    hielo: {
      background: 'linear-gradient(135deg, #e0f2f1 0%, #80deea 100%)',
      border: '#4db6ac',
      glow: 'rgba(77, 182, 172, 0.3)',
    },
    dragón: {
      background: 'linear-gradient(135deg, #f3e5f5 0%, #c084fc 100%)',
      border: '#ab47bc',
      glow: 'rgba(171, 71, 188, 0.3)',
    },
    oscuro: {
      background: 'linear-gradient(135deg, #424242 0%, #212121 100%)',
      border: '#1a1a1a',
      glow: 'rgba(0, 0, 0, 0.5)',
    },
    hada: {
      background: 'linear-gradient(135deg, #ffe0f7 0%, #ff9ec4 100%)',
      border: '#ff80ab',
      glow: 'rgba(255, 128, 171, 0.3)',
    },
  }

  return (
    colorMap[tipoLower] || {
      background: 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)',
      border: '#e0e0e0',
      glow: 'rgba(0, 0, 0, 0.1)',
    }
  )
}

const colors = getTypeColor(props.tipo)
</script>

<template>
  <div
    class="pokemon-card"
    role="button"
    tabindex="0"
    @click="emit('select', props.nombre)"
    @keyup.enter="emit('select', props.nombre)"
    :style="{
      background: colors.background,
      borderColor: colors.border,
      boxShadow: '0 4px 12px ' + colors.glow + ', 0 12px 24px ' + colors.glow,
    }"
  >
    <img :src="props.sprite" :alt="props.nombre" />
    <h2>{{ props.nombre }}</h2>
    <p class="tipo">{{ props.tipo }}</p>
  </div>
</template>

<style scoped>
.pokemon-card {
  width: 220px;
  border: 3px solid;
  padding: 16px;
  text-align: center;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  overflow: hidden;
  position: relative;
}

.pokemon-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
  transition: left 0.5s;
  z-index: 1;
}

.pokemon-card:hover::before {
  left: 100%;
}

.pokemon-card:hover {
  transform: translateY(-8px) scale(1.05);
  box-shadow: 0 12px 32px currentColor;
  filter: brightness(1.1);
}

.pokemon-card img {
  width: 130px;
  height: 130px;
  object-fit: contain;
  margin-bottom: 8px;
  transition: transform 0.3s ease;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
  position: relative;
  z-index: 2;
}

.pokemon-card:hover img {
  transform: scale(1.1) rotate(5deg);
}

.pokemon-card h2 {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin: 8px 0;
  text-transform: capitalize;
  letter-spacing: 0.5px;
  position: relative;
  z-index: 2;
}

.tipo {
  font-weight: 600;
  color: #333;
  background: rgba(255, 255, 255, 0.6);
  padding: 6px 12px;
  border-radius: 8px;
  display: inline-block;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-top: 8px;
  backdrop-filter: blur(5px);
  position: relative;
  z-index: 2;
}

/* TABLET (768px y menos) */
@media (max-width: 768px) {
  .pokemon-card {
    width: 200px;
    padding: 14px;
    border-radius: 14px;
    border-width: 2px;
  }

  .pokemon-card img {
    width: 120px;
    height: 120px;
  }

  .pokemon-card h2 {
    font-size: 18px;
  }

  .tipo {
    font-size: 13px;
    padding: 5px 10px;
  }
}

/* MÓVIL (480px y menos) */
@media (max-width: 480px) {
  .pokemon-card {
    width: 160px;
    padding: 12px;
    border-radius: 12px;
    border-width: 2px;
  }

  .pokemon-card:hover {
    transform: translateY(-4px) scale(1.03);
  }

  .pokemon-card img {
    width: 100px;
    height: 100px;
  }

  .pokemon-card:hover img {
    transform: scale(1.08) rotate(3deg);
  }

  .pokemon-card h2 {
    font-size: 16px;
    margin: 6px 0;
  }

  .tipo {
    font-size: 12px;
    padding: 4px 8px;
  }
}
</style>
