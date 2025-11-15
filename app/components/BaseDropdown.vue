<template>
  <div class="relative">
    <Listbox v-model="selectedValue" @update:model-value="handleChange">
      <div class="relative">
        <ListboxButton
          :class="buttonClasses"
          class="!px-8"
        >
          <span class="block truncate text-left">
            {{ selectedValue || placeholder }}
          </span>
          <span class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
            <ChevronUpDownIcon
              class="h-5 w-5 text-gray-400"
              aria-hidden="true"
            />
          </span>
        </ListboxButton>

        <transition
          leave-active-class="transition duration-100 ease-in"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <ListboxOptions
            class="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg bg-white py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm"
          >
            <ListboxOption
              v-for="option in options"
              :key="option.value"
              v-slot="{ active, selected }"
              :value="option.value"
              as="template"
            >
              <li
                :class="[
                  active ? 'bg-orange-100 text-orange-900' : 'text-gray-900',
                  'relative cursor-default select-none py-2 pl-10 pr-4',
                ]"
              >
                <span
                  :class="[
                    selected ? 'font-medium' : 'font-normal',
                    'block truncate',
                  ]"
                >
                  {{ option.label }}
                </span>
                <span
                  v-if="selected"
                  class="absolute inset-y-0 left-0 flex items-center pl-3 text-orange-600"
                >
                  <CheckIcon class="h-5 w-5" aria-hidden="true" />
                </span>
              </li>
            </ListboxOption>
          </ListboxOptions>
        </transition>
      </div>
    </Listbox>

    <!-- Error Message -->
    <p
      v-if="error"
      class="mt-2 text-sm text-red-500 font-medium"
    >
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import {
  Listbox,
  ListboxButton,
  ListboxOptions,
  ListboxOption,
} from '@headlessui/vue'
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/vue/20/solid'

interface DropdownOption {
  value: string
  label: string
}

// Props
const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  options: {
    type: Array as () => DropdownOption[],
    required: true
  },
  placeholder: {
    type: String,
    default: 'Selecione uma opção'
  },
  error: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  size: {
    type: String,
    default: 'lg',
    validator: (value: string) => ['sm', 'md', 'lg', 'xl'].includes(value)
  }
})

// Emits
const emit = defineEmits(['update:modelValue'])

// Internal value
const selectedValue = ref(props.modelValue)

// Watch for external changes
watch(() => props.modelValue, (newValue) => {
  selectedValue.value = newValue
})

// Classes computadas para o botão
const buttonClasses = computed(() => {
  const baseClasses = [
    'relative',
    'w-full',
    'cursor-default',
    'rounded-lg',
    'text-left',
    'shadow-md',
    'font-medium',
    'focus:outline-none',
    'focus:ring-4',
    'transition-all',
    'duration-200',
    'ease-in-out',
    'inline-flex',
    'items-center',
    'justify-between'
  ]

  // Classes de tamanho com alturas adequadas e padding horizontal melhorado
  const sizeClasses = {
    sm: 'px-6 py-2.5 text-sm h-10 min-h-[40px]',
    md: 'px-7 py-3 text-sm h-12 min-h-[48px]',
    lg: 'px-8 py-3.5 text-base h-14 min-h-[56px]',
    xl: 'px-9 py-4 text-base h-16 min-h-[64px]'
  }

  // Classes de estado - Padrão laranja do sistema
  const stateClasses = props.error
    ? [
        'bg-red-700',
        'text-white',
        'hover:bg-red-800',
        'focus:ring-red-300'
      ]
    : [
        'bg-gradient-to-r',
        'from-orange-500',
        'to-orange-600',
        'text-white',
        'hover:from-orange-600',
        'hover:to-orange-700',
        'focus:ring-orange-300'
      ]

  // Classes de disabled
  const disabledClasses = props.disabled
    ? ['opacity-50', 'cursor-not-allowed']
    : []

  return [
    ...baseClasses,
    ...sizeClasses[props.size as keyof typeof sizeClasses],
    ...stateClasses,
    ...disabledClasses
  ].join(' ')
})

// Handler para mudança de valor
const handleChange = (value: string) => {
  selectedValue.value = value
  emit('update:modelValue', value)
}
</script>
