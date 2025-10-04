<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="buttonClasses"
    @click="handleClick"
  >
    <!-- Loading Spinner -->
    <svg
      v-if="loading"
      class="animate-spin -ml-1 mr-3 h-5 w-5 text-current"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        class="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="4"
      ></circle>
      <path
        class="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>

    <!-- Button Content -->
    <slot />
  </button>
</template>

<script setup>
import { computed } from 'vue'

// Props com validação e valores padrão
const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'success', 'warning', 'danger', 'info', 'outline', 'ghost'].includes(value)
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg', 'xl'].includes(value)
  },
  disabled: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: 'button',
    validator: (value) => ['button', 'submit', 'reset'].includes(value)
  },
  fullWidth: {
    type: Boolean,
    default: false
  }
})

// Emits para eventos
const emit = defineEmits(['click'])

// Classes computadas baseadas nas props
const buttonClasses = computed(() => {
  const baseClasses = [
    'inline-flex',
    'items-center',
    'justify-center',
    'font-medium',
    'rounded-lg',
    'shadow-md',
    'transition-all',
    'duration-200',
    'ease-in-out',
    'focus:outline-none',
    'focus:ring-2',
    'focus:ring-offset-2',
    'disabled:opacity-50',
    'disabled:cursor-not-allowed'
  ]

  // Classes de tamanho com alturas adequadas e padding horizontal aumentado
  const sizeClasses = {
    sm: 'px-6 py-2.5 text-sm gap-2 h-10 min-h-[44px]',
    md: 'px-8 py-3 text-sm gap-2 h-12 min-h-[48px]',
    lg: 'px-10 py-3.5 text-base gap-2 h-14 min-h-[56px]',
    xl: 'px-12 py-4 text-base gap-2 h-16 min-h-[64px]'
  }

  // Classes de variante
  const variantClasses = {
    primary: [
      'bg-gradient-to-r',
      'from-orange-500',
      'to-orange-600',
      'text-white',
      'hover:from-orange-600',
      'hover:to-orange-700',
      'focus:ring-orange-500/50',
      'shadow-orange-500/25',
      'hover:shadow-orange-500/40'
    ],
    secondary: [
      'bg-gradient-to-r',
      'from-secondary-800',
      'to-secondary-900',
      'text-white',
      'hover:from-secondary-700',
      'hover:to-secondary-800',
      'focus:ring-secondary-500/50',
      'shadow-secondary-500/25',
      'hover:shadow-secondary-500/40'
    ],
    success: [
      'bg-gradient-to-r',
      'from-orange-500',
      'to-orange-600',
      'text-white',
      'hover:from-orange-600',
      'hover:to-orange-700',
      'focus:ring-orange-500/50',
      'shadow-orange-500/25',
      'hover:shadow-orange-500/40'
    ],
    warning: [
      'bg-gradient-to-r',
      'from-warning-500',
      'to-warning-600',
      'text-white',
      'hover:from-warning-600',
      'hover:to-warning-700',
      'focus:ring-warning-500/50',
      'shadow-warning-500/25',
      'hover:shadow-warning-500/40'
    ],
    danger: [
      'bg-gradient-to-r',
      'from-danger-500',
      'to-danger-600',
      'text-white',
      'hover:from-danger-600',
      'hover:to-danger-700',
      'focus:ring-danger-500/50',
      'shadow-danger-500/25',
      'hover:shadow-danger-500/40'
    ],
    info: [
      'bg-gradient-to-r',
      'from-info-500',
      'to-info-600',
      'text-white',
      'hover:from-info-600',
      'hover:to-info-700',
      'focus:ring-info-500/50',
      'shadow-info-500/25',
      'hover:shadow-info-500/40'
    ],
    outline: [
      'border-2',
      'border-primary-500',
      'text-primary-500',
      'bg-transparent',
      'hover:bg-primary-500',
      'hover:text-white',
      'focus:ring-primary-500/50',
      'shadow-primary-500/10',
      'hover:shadow-primary-500/25'
    ],
    ghost: [
      'text-primary-500',
      'bg-transparent',
      'hover:bg-primary-50',
      'focus:ring-primary-500/50',
      'shadow-none',
      'hover:shadow-lg',
      'hover:shadow-primary-500/10'
    ]
  }

  // Largura total ou largura mínima
  const widthClasses = props.fullWidth ? 'w-full' : 'min-w-[120px]'

  return [
    ...baseClasses,
    ...sizeClasses[props.size],
    ...variantClasses[props.variant],
    widthClasses
  ].filter(Boolean).join(' ')
})

// Handler para o evento click
const handleClick = (event) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>
