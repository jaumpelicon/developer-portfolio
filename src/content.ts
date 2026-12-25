export const links = {
  github: 'https://github.com/jaumpelicon/',
  linkedin: 'https://linkedin.com/in/pelicon-joao/',
  email: 'peliconjoao@gmail.com',
  phone: '+55 (67) 99630-3360',
  phoneHref: 'tel:+5567996303360',
  location: 'Ponta Porã, MS',
}

export const sections = ['about', 'skills', 'projects', 'contact'] as const

export const companies = ['CI&T', 'Compass UOL', 'Jera Software']

/** `key` é o índice do texto em projects.items no i18n (o 4 segue oculto). */
export const projects = [
  {
    key: 0,
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Rock_in_Rio_-_Madrid_2012.jpg',
    technologies: ['Flutter', 'Bloc', 'Firebase', 'Google Maps', 'Push Notifications'],
    live: 'https://apps.apple.com/us/app/rock-in-rio/id1478184797',
    featured: true,
  },
  {
    key: 1,
    image: 'https://s2-redeglobo.glbimg.com/zWlIzM0Il6Mt_69jYOpv5lPHliA=/0x0:2844x1582/924x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_b58693ed41d04a39826739159bf600a0/internal_photos/bs/2025/u/c/JjB2OxSQSMlv8r98BV5w/captura-de-tela-2025-09-12-as-15.18.34.png',
    technologies: ['Flutter', 'Clean Architecture', 'Bloc', 'GraphQL', 'Atomic Design'],
    live: 'https://apps.apple.com/us/app/the-town/id6446201849',
    featured: true,
  },
  {
    key: 2,
    image: 'https://images.sympla.com.br/60c3b139d32cd.png',
    technologies: ['Flutter', 'Firebase', 'REST API', 'GetIt', 'GoRouter'],
    live: 'https://apps.apple.com/us/app/encontre-no-sesc/id6443436934',
    featured: false,
  },
  {
    key: 3,
    image: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c2/60/ed/c260ede4-93c8-e363-6d4e-374d835a601b/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/230x0w.webp',
    technologies: ['Flutter', 'MVVM', 'Firebase', 'Google Maps', 'WebSocket'],
    live: 'https://apps.apple.com/br/app/hubhouse/id6747359779',
    featured: false,
  },
  {
    key: 5,
    image: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/35/f6/ed/35f6ed6c-91cc-8cd7-b5bb-b349ceddeaec/meubilheteAppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/230x0w.webp',
    technologies: ['Flutter', 'Bloc', 'QR Code', 'Dio', 'Local Storage'],
    live: 'https://apps.apple.com/br/app/meu-bilhete-produtor/id6747603643',
    featured: false,
  },
]

export type Project = (typeof projects)[number]

export const skillGroups = [
  [['Flutter', 95], ['Kotlin', 90], ['Swift', 85], ['React Native', 75]],
  [['Node.js / Nest.js', 85], ['Ruby on Rails', 88], ['Spring Boot (Kotlin)', 78], ['Vue.js', 80]],
  [['Clean Architecture', 92], ['CI/CD / Fastlane', 88], ['Git / GitLab / Azure', 90], ['Firebase / Mixpanel', 85]],
] as const

export const tools = ['Flutter', 'Kotlin', 'Swift', 'Bloc', 'GetIt', 'GoRouter', 'Firebase', 'GraphQL', 'REST API', 'Dio', 'TypeScript', 'KMP']
