export default defineNuxtPlugin((nuxtApp) => {
  const visible = useState('loading-visible', () => true)

  nuxtApp.hook('page:start', () => {
    visible.value = true
  })

  nuxtApp.hook('page:finish', () => {
    setTimeout(() => {
      visible.value = false
    }, 500)
  })
})