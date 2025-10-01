import { useToast as useVueToastification } from 'vue-toastification'

export const useToast = () => {
  const toast = useVueToastification()

  return {
    success: (message: string) => {
      console.log('Toast success:', message) // Debug
      toast.success(message)
    },
    error: (message: string) => {
      console.log('Toast error:', message) // Debug
      toast.error(message)
    },
    warning: (message: string) => {
      console.log('Toast warning:', message) // Debug
      toast.warning(message)
    },
    info: (message: string) => {
      console.log('Toast info:', message) // Debug
      toast.info(message)
    },
    default: (message: string) => {
      console.log('Toast default:', message) // Debug
      toast(message)
    }
  }
}
