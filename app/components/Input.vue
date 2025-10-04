<template>
  <div class="w-full">
    <!-- Input Container -->
    <div class="relative group">
      <!-- Icon Left -->
      <div
        v-if="$slots.leftIcon"
        class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10"
      >
        <slot name="leftIcon" />
      </div>

      <!-- Input Field -->
      <input
        :id="inputId"
        :type="showPassword ? 'text' : type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :autocomplete="autocomplete"
        :class="inputClasses"
        @input="handleInput"
        @blur="handleBlur"
        @focus="handleFocus"
        @keydown="handleKeydown"
      />

      <!-- Icon Right -->
      <div
        v-if="$slots.rightIcon"
        class="absolute inset-y-0 right-0 pr-4 flex items-center z-10"
      >
        <slot name="rightIcon" />
      </div>

      <!-- Password Toggle Button -->
      <button
        v-if="type === 'password' && !disabled"
        type="button"
        class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200 z-10"
        @click="togglePassword"
      >
        <svg v-if="showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
        </svg>
        <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      </button>

      <!-- Clear Button -->
      <button
        v-if="clearable && modelValue && !disabled && type !== 'password'"
        type="button"
        class="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200 z-10"
        @click="clearInput"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <!-- Focus Ring -->
      <div class="absolute inset-0 rounded-xl ring-0 ring-primary-500/20 transition-all duration-300 group-focus-within:ring-4 pointer-events-none"></div>
    </div>

    <!-- Helper Text -->
    <p
      v-if="helperText"
      :class="helperTextClasses"
    >
      {{ helperText }}
    </p>

    <!-- Error Message -->
    <p
      v-if="error"
      class="mt-2 text-sm text-danger-500 font-medium"
    >
      {{ error }}
    </p>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

// Props com validação e valores padrão
const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  type: {
    type: String,
    default: 'text',
    validator: (value) => ['text', 'email', 'password', 'number', 'tel', 'url', 'search'].includes(value)
  },
  label: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: ''
  },
  helperText: {
    type: String,
    default: ''
  },
  error: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  readonly: {
    type: Boolean,
    default: false
  },
  required: {
    type: Boolean,
    default: false
  },
  clearable: {
    type: Boolean,
    default: false
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg', 'xl'].includes(value)
  },
  autocomplete: {
    type: String,
    default: 'off'
  }
})

// Emits para eventos
const emit = defineEmits(['update:modelValue', 'blur', 'focus', 'keydown', 'clear'])

// ID único para o input
const inputId = ref(`input-${Math.random().toString(36).substr(2, 9)}`)

// Estado para mostrar/ocultar senha
const showPassword = ref(false)


// Classes computadas para o input
const inputClasses = computed(() => {
  const baseClasses = [
    'block',
    'w-full',
    'border',
    'rounded-lg',
    'transition-all',
    'duration-200',
    'focus:outline-none',
    'disabled:opacity-50',
    'disabled:cursor-not-allowed',
    'read-only:bg-gray-50',
    'read-only:cursor-default',
    'placeholder:text-gray-400',
    'placeholder:font-normal'
  ]

  // Classes de tamanho com alturas adequadas e padding melhorado
  const sizeClasses = {
    sm: 'h-10 px-6 text-sm min-h-[40px]',
    md: 'h-12 px-7 text-sm min-h-[48px]',
    lg: 'h-14 px-8 text-base min-h-[56px]',
    xl: 'h-16 px-9 text-base min-h-[64px]'
  }

  // Classes de estado
  const stateClasses = props.error
    ? [
        'border-red-300',
        'bg-white',
        'focus:border-red-500',
        'focus:ring-2',
        'focus:ring-red-200'
      ]
    : [
        'border-gray-300',
        'bg-white',
        'focus:border-orange-500',
        'focus:ring-2',
        'focus:ring-orange-200',
        'hover:border-gray-400'
      ]

  // Padding para ícones (sobrescreve apenas o padding específico do lado do ícone)
  const iconPaddingClasses = []
  if (props.$slots?.leftIcon) {
    iconPaddingClasses.push('pl-16')
  }
  if (props.$slots?.rightIcon || (props.clearable && props.modelValue) || props.type === 'password') {
    iconPaddingClasses.push('pr-16')
  }

  return [
    ...baseClasses,
    ...sizeClasses[props.size],
    ...stateClasses,
    ...iconPaddingClasses
  ].join(' ')
})

// Classes computadas para o texto de ajuda
const helperTextClasses = computed(() => {
  return [
    'mt-2',
    'text-sm',
    'font-medium',
    props.error ? 'text-danger-500' : 'text-text-secondary'
  ].join(' ')
})

// Handlers para eventos
const handleInput = (event) => {
  emit('update:modelValue', event.target.value)
}

const handleBlur = (event) => {
  emit('blur', event)
}

const handleFocus = (event) => {
  emit('focus', event)
}

const handleKeydown = (event) => {
  emit('keydown', event)
}

const clearInput = () => {
  emit('update:modelValue', '')
  emit('clear')
}

const togglePassword = () => {
  showPassword.value = !showPassword.value
}
</script>