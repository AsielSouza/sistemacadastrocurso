export const useSimpleToast = () => {
  const showToast = (message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info') => {
    // Criar elemento do toast
    const toast = document.createElement('div')
    toast.className = `fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-xl text-white font-medium transform transition-all duration-300 translate-x-full opacity-0 max-w-sm cursor-pointer`
    
    // Definir cores e ícones baseados no tipo
    const config = {
      success: { 
        bgClasses: ['bg-green-500', 'hover:bg-green-600'], 
        icon: '✓' 
      },
      error: { 
        bgClasses: ['bg-red-500', 'hover:bg-red-600'], 
        icon: '✕' 
      },
      warning: { 
        bgClasses: ['bg-yellow-500', 'hover:bg-yellow-600'], 
        icon: '⚠' 
      },
      info: { 
        bgClasses: ['bg-blue-500', 'hover:bg-blue-600'], 
        icon: 'ℹ' 
      }
    }
    
    // Adicionar classes separadamente
    config[type].bgClasses.forEach(cls => toast.classList.add(cls))
    toast.innerHTML = `
      <div class="flex items-center space-x-3">
        <span class="text-lg">${config[type].icon}</span>
        <span class="flex-1">${message}</span>
        <span class="text-sm opacity-75">×</span>
      </div>
    `
    
    // Adicionar ao body
    document.body.appendChild(toast)
    
    // Animar entrada
    setTimeout(() => {
      toast.classList.remove('translate-x-full', 'opacity-0')
      toast.classList.add('translate-x-0', 'opacity-100')
    }, 10)
    
    // Remover após 5 segundos
    setTimeout(() => {
      toast.classList.add('translate-x-full', 'opacity-0')
      setTimeout(() => {
        if (document.body.contains(toast)) {
          document.body.removeChild(toast)
        }
      }, 300)
    }, 5000)
    
    // Permitir fechar clicando
    toast.addEventListener('click', () => {
      toast.classList.add('translate-x-full', 'opacity-0')
      setTimeout(() => {
        if (document.body.contains(toast)) {
          document.body.removeChild(toast)
        }
      }, 300)
    })
  }

  return {
    success: (message: string) => {
      console.log('Simple Toast success:', message)
      showToast(message, 'success')
    },
    error: (message: string) => {
      console.log('Simple Toast error:', message)
      showToast(message, 'error')
    },
    warning: (message: string) => {
      console.log('Simple Toast warning:', message)
      showToast(message, 'warning')
    },
    info: (message: string) => {
      console.log('Simple Toast info:', message)
      showToast(message, 'info')
    }
  }
}
