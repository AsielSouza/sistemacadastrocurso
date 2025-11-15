<template>
  <button
    :type="type as 'button' | 'submit' | 'reset' | undefined"
    :disabled="disabled"
    :class="buttonClasses"
    :style="buttonStyles"
    @click="handleClick"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <!-- Container do ícone para garantir alinhamento perfeito -->
    <div 
      class="flex items-center justify-center flex-shrink-0" 
      :style="{ 
        width: '56px', 
        height: '56px',
        margin: '0',
        padding: '0'
      }"
    >
      <!-- Ícone de adicionar usuário -->
      <svg
        class="w-6 h-6 transition-transform duration-300"
        :class="{ 'rotate-90': isHovered }"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        style="display: block; margin: 0; padding: 0;"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M12 4v16m8-8H4"
        />
      </svg>
    </div>

    <!-- Texto que aparece no hover -->
    <span
      class="font-semibold whitespace-nowrap transition-all duration-300 ease-in-out inline-block"
      :style="{
        opacity: isHovered ? 1 : 0,
        maxWidth: isHovered ? '200px' : '0px',
        width: isHovered ? 'auto' : '0px',
        marginLeft: isHovered ? '0.75rem' : '0'
      }"
    >
      Novo Cadastro
    </span>
  </button>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// Props
const props = defineProps({
  disabled: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: 'button',
    validator: (value: string) => ['button', 'submit', 'reset'].includes(value)
  }
})

// Emits
const emit = defineEmits(['click'])

// Estado do hover
const isHovered = ref(false)

// Estilos computados para as cores baseadas na paleta info do sistema
// Azul vibrante que contrasta perfeitamente com o fundo laranja #F16411
const buttonStyles = computed(() => {
  // Paleta info do sistema (azul vibrante)
  // info-500: #3b82f6 e info-600: #2563eb criam excelente contraste com laranja
  const gradientStart = '#3b82f6'  // info-500 - azul vibrante
  const gradientEnd = '#2563eb'    // info-600 - azul mais escuro
  const hoverStart = '#2563eb'     // Hover - azul mais escuro
  const hoverEnd = '#1d4ed8'       // info-700 - azul ainda mais escuro no hover

  if (isHovered.value) {
    return {
      background: `linear-gradient(to right, ${hoverStart}, ${hoverEnd})`,
      boxShadow: '0 20px 25px -5px rgba(37, 99, 235, 0.4), 0 10px 10px -5px rgba(37, 99, 235, 0.3)'
    }
  }

  return {
    background: `linear-gradient(to right, ${gradientStart}, ${gradientEnd})`,
    boxShadow: '0 10px 15px -3px rgba(59, 130, 246, 0.4), 0 4px 6px -2px rgba(59, 130, 246, 0.3)'
  }
})

// Classes computadas
const buttonClasses = computed(() => {
  const baseClasses = [
    'group',
    'relative',
    'flex',
    'items-center',
    'justify-center',
    'font-medium',
    'rounded-full',
    'text-white',
    'transition-all',
    'duration-300',
    'ease-in-out',
    'focus:outline-none',
    'focus:ring-2',
    'focus:ring-offset-2',
    'disabled:opacity-50',
    'disabled:cursor-not-allowed',
    'overflow-hidden'
  ]

  // Tamanho base (circular) - expande no hover para a esquerda
  // Mantém altura fixa e alinhamento consistente
  // pl-0 garante que o círculo fique alinhado com a borda esquerda quando expandido
  const sizeClasses = isHovered.value
    ? 'h-14 w-auto min-w-[56px] pr-4 pl-0 justify-start'
    : 'w-14 h-14 min-w-[56px] justify-center'

  // Classes de focus ring baseadas na cor info-500 (#3b82f6)
  const focusClasses = 'focus:ring-info-500'

  return [
    ...baseClasses,
    sizeClasses,
    focusClasses
  ].filter(Boolean).join(' ')
})

// Handler para o evento click
const handleClick = (event: MouseEvent) => {
  if (!props.disabled) {
    emit('click', event)
  }
}
</script>

