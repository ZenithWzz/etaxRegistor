// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: false },
  modules: ['@nuxt/ui'],
  ui: {
    primary: 'red',
    gray: 'neutral'
  },
  css: ['~/assets/css/main.css'],
  typescript: {
    strict: true,
    shim: false
  },
  app: {
    head: {
      title: 'SMSMKT Consent',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=1' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href:
            'https://fonts.googleapis.com/css2?family=Prompt:wght@400;500;600;700&display=swap'
        }
      ]
    }
  }
});
