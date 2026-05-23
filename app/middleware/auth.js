export default defineNuxtRouteMiddleware(async (to) => {
  const { profile, authenticated } = useAuth()

  await profile()

  if (!authenticated.value && to.path !== '/login') {
    return navigateTo('/login')
  }
})