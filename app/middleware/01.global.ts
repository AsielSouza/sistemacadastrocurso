export default defineNuxtRouteMiddleware(async (to) => {
  // Lista de rotas que não precisam de autenticação
  const publicRoutes = ['/login', '/novo-cadastro']
  
  // Verifica se a rota atual é pública
  const isPublicRoute = publicRoutes.includes(to.path)
  
  console.log('🔒 Middleware Global executado:', {
    path: to.path,
    isPublicRoute,
    timestamp: new Date().toISOString()
  })
  
  // Se é uma rota pública, permite acesso
  if (isPublicRoute) {
    return
  }
  
  // Para rotas protegidas, verifica autenticação
  const { isAuthenticated, getCurrentUser } = useAuth()
  
  try {
    // Verifica o estado de autenticação atual
    await getCurrentUser()
    
    console.log('🔍 Estado de autenticação:', {
      isAuthenticated: isAuthenticated.value,
      path: to.path
    })
    
    // Se não está autenticado, redireciona para login
    if (!isAuthenticated.value) {
      console.log('❌ Usuário não autenticado, redirecionando para /login')
      return navigateTo('/login')
    }
    
    console.log('✅ Usuário autenticado, acesso liberado')
    
  } catch (error) {
    console.error('🚨 Erro no middleware de autenticação:', error)
    return navigateTo('/login')
  }
})
