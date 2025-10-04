// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],
  
  // Configuração do Tailwind CSS
  tailwindcss: {
    configPath: 'tailwind.config.js',
    exposeConfig: false,
    viewer: true,
  },
  
  // Desabilitar SSR - usar apenas SPA mode
  ssr: false,
  
  runtimeConfig: {
    // Variáveis privadas (apenas no servidor)
    // privateKey: process.env.PRIVATE_KEY,
    
    // Variáveis públicas (disponíveis no cliente e servidor)
    public: {
      supabaseUrl: process.env.SUPABASE_URL,
      supabaseKey: process.env.SUPABASE_KEY,
    }
  }
})