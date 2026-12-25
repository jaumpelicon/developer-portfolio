export const links = {
  github: 'https://github.com/jaumpelicon/',
  linkedin: 'https://linkedin.com/in/pelicon-joao/',
  email: 'peliconjoao@gmail.com',
  phone: '+55 (67) 99630-3360',
  phoneHref: 'tel:+5567996303360',
  location: 'Ponta Porã, MS',
}

export const sections = ['about', 'skills', 'projects', 'contact'] as const

const shot = (file: string) => `${import.meta.env.BASE_URL}projects/${file}`

/** `key` é o índice do texto em projects.items no i18n (o 4 segue oculto). */
export const projects = [
  {
    key: 6,
    image: shot('prudential-icon.jpg'),
    screens: [shot('prudential-1.jpg'), shot('prudential-2.jpg'), shot('prudential-3.jpg')],
    role: 'Sentinel',
    technologies: ['Flutter', 'Swift', 'Kotlin', 'BLoC', 'Clean Architecture'],
    live: 'https://apps.apple.com/br/app/prudential-seguros/id6736710765',
    featured: true,
  },
  {
    key: 7,
    image: shot('vivara-icon.jpg'),
    screens: [shot('vivara-1.jpg'), shot('vivara-2.jpg'), shot('vivara-3.jpg')],
    role: 'Controller',
    technologies: ['E-commerce', 'Multi-tenant', 'iOS', 'Android'],
    live: 'https://apps.apple.com/br/app/vivara/id1049484217',
    featured: true,
  },
  {
    key: 0,
    image: shot('rock-in-rio-icon.jpg'),
    screens: [shot('rock-in-rio-1.png'), shot('rock-in-rio-2.png'), shot('rock-in-rio-3.png')],
    role: 'Duelist',
    technologies: ['Flutter', 'Bloc', 'Firebase', 'Google Maps', 'Push Notifications'],
    live: 'https://apps.apple.com/us/app/rock-in-rio/id1478184797',
    featured: true,
  },
  {
    key: 1,
    image: shot('the-town-icon.jpg'),
    screens: [] as string[],
    role: '',
    technologies: ['Flutter', 'Clean Architecture', 'Bloc', 'GraphQL', 'Atomic Design'],
    live: 'https://apps.apple.com/us/app/the-town/id6446201849',
    featured: false,
  },
  {
    key: 8,
    image: shot('dinalicia.jpg'),
    screens: [] as string[],
    role: '',
    technologies: ['Nuxt 3', 'Vue', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    live: 'https://www.dinalicia.com/',
    featured: false,
  },
  {
    key: 2,
    image: shot('veloe-icon.jpg'),
    screens: [] as string[],
    role: '',
    technologies: ['Android', 'iOS', 'Flutter Module', 'Kotlin', 'Swift', 'BLoC', 'GraphQL'],
    live: 'https://apps.apple.com/br/app/veloe-tag-ipva-e-mais/id1278343398',
    featured: false,
  },
  {
    key: 3,
    image: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c2/60/ed/c260ede4-93c8-e363-6d4e-374d835a601b/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/230x0w.webp',
    screens: [] as string[],
    role: '',
    technologies: ['Flutter', 'Clean Architecture', 'BLoC', 'Dio', 'Firebase'],
    live: 'https://apps.apple.com/br/app/hubhouse/id6747359779',
    featured: false,
  },
  {
    key: 5,
    image: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/35/f6/ed/35f6ed6c-91cc-8cd7-b5bb-b349ceddeaec/meubilheteAppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/230x0w.webp',
    screens: [] as string[],
    role: '',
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

export const commerce = ['VTEX', 'Shopify', 'Magento', 'Multi-tenant', 'Cloud Commerce']
export const ai = ['AI First', 'AI Fluency', 'Claude']
