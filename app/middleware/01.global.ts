export default defineNuxtRouteMiddleware(async (to) => {
  // Lista de rotas que não precisam de autenticação (case insensitive)
  const publicRoutes = ['/login', '/novo-cadastro', '/Login', '/NovoCadastro', '/NOVO-CADASTRO', '/LOGIN']
  
  // Verifica se a rota atual é pública (case insensitive)
  const isPublicRoute = publicRoutes.some(route => 
    route.toLowerCase() === to.path.toLowerCase()
  )
  
  console.log('🔒 Middleware Global executado:', {
    path: to.path,
    isPublicRoute,
    timestamp: new Date().toISOString()
  })
  
  // Para todas as rotas, verifica autenticação primeiro
  const { isAuthenticated, getCurrentUser } = useAuth()
  
  try {
    // Verifica o estado de autenticação atual
    await getCurrentUser()
    
    console.log('🔍 Estado de autenticação:', {
      isAuthenticated: isAuthenticated.value,
      path: to.path
    })
    
    // Se está autenticado e tenta acessar qualquer variação de página de login, redireciona para index
    const isLoginRoute = ['/login', '/Login', '/LOGIN'].some(route => 
      route.toLowerCase() === to.path.toLowerCase()
    )
    
    if (isAuthenticated.value && isLoginRoute) {
      console.log('✅ Usuário logado acessando página de login, redirecionando para /')
      return navigateTo('/')
    }
    
    // Se não está autenticado e tenta acessar rota protegida, redireciona para login
    if (!isAuthenticated.value && !isPublicRoute) {
      console.log('❌ Usuário não autenticado, redirecionando para /login')
      return navigateTo('/login')
    }
    
    console.log('✅ Acesso liberado para:', to.path)
    
  } catch (error) {
    console.error('🚨 Erro no middleware de autenticação:', error)
    // Em caso de erro, redireciona para login se não for rota pública
    if (!isPublicRoute) {
      return navigateTo('/login')
    }
  }
})
