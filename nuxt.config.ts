import { defineNuxtConfig } from 'nuxt/config'

// export default defineNuxtConfig({
//   ssr: true,  // ⚠️ هذا أهم شيء الآن
//   devtools: { enabled: false },
  
//   modules: ['@pinia/nuxt'],
//   css: [
//     'bootstrap/dist/css/bootstrap.min.css',
//     'bootstrap-icons/font/bootstrap-icons.css'
//   ],
//   compatibilityDate: '2025-12-28'
// })
export default defineNuxtConfig({
   ssr: true,  // ⚠️ هذا أهم شيء الآن
  devtools: { enabled: false },
  modules: [
    '@pinia/nuxt'
  ],
  
  css: [
    'bootstrap/dist/css/bootstrap.min.css',
    'bootstrap-icons/font/bootstrap-icons.css',
    '~/assets/css/main.css'
  ],
  
  imports: {
    dirs: [
      'composables',
      'stores',
      'utils'
    ]
  },
  
  vite: {
    optimizeDeps: {
      include: ['bootstrap']
    }
  },
  
  build: {
    transpile: ['pinia', 'bootstrap']
  },
  
  runtimeConfig: {
    public: {
      apiBase: 'https://fakestoreapi.com'
    }
  },
  
  app: {
    head: {
      title: 'Developer Test Store',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'E-commerce store built with Nuxt 3, Pinia, and Bootstrap 5' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },
  
  components: [
    {
      path: '~/components',
      pathPrefix: false,
      extensions: ['.vue']
    }
  ],
  
    compatibilityDate: '2025-12-28'

})

