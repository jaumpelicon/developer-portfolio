import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'pt-BR',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'i18nextLng',
      convertDetectedLanguage: (lng: string) => (lng.startsWith('en') ? 'en-US' : 'pt-BR'),
    },
    resources: {
      'en-US': {
        translation: {
          ui: {
            timeline: [
              { place: 'UFMS', role: 'B.Sc. Computer Science', period: '2018 – 2022', rank: 'Recruit', note: 'Where it all started. Member of the Tutorial Education Program (PET): research, teaching and outreach.' },
              { place: 'Jera Software', role: 'Android, then Fullstack Developer', period: 'Jul 2020 – Apr 2023', rank: 'Agent', note: 'End-to-end products: Flutter, Kotlin and Swift apps, Ruby on Rails back end and Vue.js web.' },
              { place: 'Compass UOL', role: 'Mobile Developer', period: 'May 2023 – Feb 2024', rank: 'Veteran', note: 'Flutter with native integrations, GraphQL, Clean Architecture, BLoC, Atomic Design and unit tests.' },
              { place: 'Kobe', role: 'Fullstack Developer, e-commerce', period: 'Feb 2024 – Jan 2025', rank: 'Elite', note: 'Multi-tenant e-commerce on VTEX, Shopify and Magento: many stores and brands, one code base. Vivara app.' },
              { place: 'CI&T', role: 'Senior Software Engineer, Mobile', period: 'Feb 2025 – present', rank: 'Legend', note: 'Promoted to Senior in under a year. Technical leadership, mentoring, code reviews and architecture decisions.' },
            ],
            visit: 'Visit site', phone: 'Phone', location: 'Location', sending: 'Sending...',
            sent: 'Message sent successfully! 🎉', failed: 'Could not send the message. Please try again.',
            copy: 'Copy email', copied: 'Email copied!', scroll: 'Scroll to explore',
            journey: 'Journey', experience: 'years of experience', downloads: 'Rock in Rio downloads', apps: 'apps in the portfolio',
            sphere: '3D gallery', list: 'List', drag: 'Drag to spin', store: 'App Store', code: 'GitHub', previous: 'Previous', next: 'Next',
            theme: 'Toggle theme', language: 'Mudar para português', top: 'Back to top',
            dot: 'Release the full stop', catch: 'Catch the full stop',
            trophies: 'Achievements', unlocked: 'Achievement unlocked', hint: 'There are {{count}} hidden achievements here. Unlock all of them for the golden mode.', gold: 'Radiant mode unlocked!',
            kicker: { about: 'Player profile', skills: 'Loadout', projects: 'Agent select', contact: 'Join the squad' },
            play: 'Start match', queue: 'In queue: open to freelance and full-time', motto: 'Better than yesterday, worse than tomorrow.', history: 'Match history', current: 'Live match', lock: 'Lock in', select: 'Choose your agent (keys 1 to 3)', commerce: 'E-commerce', ai: 'AI', medals: 'Medals', english: 'English B2',
            medalList: ['MBA Full-stack Software Engineering, Rocketseat (2024 – 2025)', 'AI Fluency: Framework & Foundations', 'Claude 101', 'National meeting of the Tutorial Education Program (PET)'],
            achievements: {
              explorer: { title: 'Explorer', hint: 'Reach the end of the site' },
              dot: { title: 'Headshot', hint: 'Hit the bouncing dot' },
              curator: { title: 'Ace', hint: 'Check every agent and drop' },
              polyglot: { title: 'Polyglot', hint: 'Switch the language' },
              daynight: { title: 'Day and night', hint: 'Switch the theme' },
              contact: { title: 'Let\'s talk', hint: 'Copy my email' }
            }
          },
          nav: {
            home: 'Home',
            about: 'About',
            skills: 'Skills',
            projects: 'Projects',
            contact: 'Contact'
          },
          hero: {
            greeting: 'Hello, I am',
            name: 'João Carlos Peliçon Ramos',
            title: 'Senior Mobile Engineer',
            specialization: 'specialized in',
            tech: 'Flutter | Android | iOS',
            description: 'I build exceptional mobile applications using Flutter, Kotlin, and Swift. Passionate about clean code, scalable architecture, and delivering innovative solutions.',
            button: 'View My Work',
          },
          about: {
            title: 'About Me',
            subtitle: 'Passionate about creating mobile apps that make a difference',
            description1: 'With over 6 years in mobile development, I am a Senior Mobile Engineer at CI&T, after Jera Software, Compass UOL and Kobe, delivering scalable, high-quality apps. My journey began with Computer Science at UFMS (2018 to 2022), continued with a Full-stack Software Engineering MBA at Rocketseat and turned into a passion for seamless, high-performance mobile applications.',
            description2: 'I specialize in Flutter, Kotlin, and Swift, with solid experience in clean architecture, state management with Bloc, integration with REST and GraphQL APIs, and CI/CD. Flexible and adaptable, I have worked with various technologies such as React, Ruby on Rails, Node, Vue.js, I am always ready and love challenges, I get excited about learning new technologies to deliver the most innovative solutions.',
            traits: ['Proactive', 'Collaborative', 'Adaptable', 'Resilient'],
            features: [
              {
                title: 'Clean Architecture',
                description: 'Application of MVVM, MVC and Clean Architecture with clean and scalable code.'
              },
              {
                title: 'Innovation',
                description: 'Exploring new mobile technologies and creative solutions for complex challenges.'
              },
              {
                title: 'Teamwork',
                description: 'Effective collaboration in an agile model with a culture of feedback and open dialogue.'
              },
              {
                title: 'Continuous Improvement',
                description: 'Dedicated to continuous learning and constant evolution of skills.'
              }
            ]
          },
          projects: {
            title: 'Featured Projects',
            subtitle: 'Some of my recent projects that demonstrate my skills in mobile development',
            otherProjects: 'Other Projects',
            viewAll: 'View All Projects',
            items: [
              {
                title: 'Rock in Rio',
                description: 'Official app for the world\'s largest music festival. Developed for iOS and Android with Flutter, including a complete lineup, personalized schedule, interactive festival map, show notifications, and social media integration. Over 100k downloads. Worked on it at Jera.',
              },
              {
                title: 'The Town',
                description: 'Official application for The Town São Paulo festival. Modern interface with lineup visualization, ticket purchase, personalized show schedule, event map, and accessibility features. Clean Architecture with unit tests.',
              },
              {
                title: 'Veloe',
                description: 'App for the Veloe toll and parking tag: IPVA, licensing and fine payments, statements, tag management and the Veloe benefits club. Native Android and iOS app with a Flutter module. Worked on it at Compass UOL.',
              },
              {
                title: 'HubHouse',
                description: 'App for construction company customers: technical support tickets, property documents, payments, post-sale journey, maintenance manual, handover inspection and notices. A freelance project I built entirely, 100% in Flutter; today it carries on with the company owner.',
              },
              {
                title: 'Sports Management App',
                description: 'Application for gyms and sports centers with class scheduling, attendance control, personalized training plans, and integration with wearables for activity tracking.',
              },
              {
                title: 'Ticketing System',
                description: 'Platform for selling and validating event tickets. Dynamic QR Code, offline validation, access control, real-time reports, and integration with payment gateways.',
              },
              { title: 'Prudential Seguros', description: 'Official app for Prudential Brazil customers: policy and coverage details, beneficiaries, payments, statements and claims, all in one place. Working on it at CI&T.' },
              { title: 'Vivara', description: 'Official app of Vivara, a reference jewelry brand: browse collections and gift options and buy rings, necklaces, bracelets, watches and earrings. Worked on it at Kobe.' },
              { title: 'Dinalícia', description: 'Website and sales system for a sweets shop in Ponta Porã: catalog, cart with orders sent through WhatsApp, delivery, discounts and an admin panel. I am the owner: designed, built and maintained entirely by me.' }
            ]
          },
          skills: {
            title: 'Skills & Technologies',
            subtitle: 'Technologies and tools I use to create high-quality applications',
            techTitle: 'Technologies I work with',
            categories: [
              {
                title: 'Mobile',
              },
              {
                title: 'Backend & Frontend',
              },
              {
                title: 'Architecture & DevOps',
              }
            ]
          },
          contact: {
            title: 'Get in Touch',
            subtitle: 'Always open to new opportunities and challenging projects. Let\'s talk about how we can work together!',
            form: {
              title: 'Send a message',
              firstName: 'First Name',
              firstNamePlaceholder: 'Your first name',
              lastName: 'Last Name',
              lastNamePlaceholder: 'Your last name',
              email: 'Email',
              emailPlaceholder: 'your.email@example.com',
              subject: 'Subject',
              subjectPlaceholder: 'Project discussion',
              message: 'Message',
              messagePlaceholder: 'Tell me about your project...',
              button: 'Send Message'
            },
            connect: {
              title: 'Let\'s connect',
              description: 'Currently available for freelance projects and full-time opportunities. If you have a project in mind or just want to talk about mobile technology, I would love to hear from you.',
              followMe: 'Follow me'
            },
            footer: '© 2026 João Carlos Peliçon Ramos. Developed with ❤️ using React and Tailwind CSS.'
          }
        }
      },
      'pt-BR': {
        translation: {
          ui: {
            timeline: [
              { place: 'UFMS', role: 'Faculdade: Ciência da Computação', period: '2018 – 2022', rank: 'Recruta', note: 'Onde tudo começou. Membro do Programa de Educação Tutorial (PET): pesquisa, ensino e extensão.' },
              { place: 'Jera Software', role: 'Android e depois Fullstack', period: 'jul 2020 – abr 2023', rank: 'Agente', note: 'Produtos de ponta a ponta: apps em Flutter, Kotlin e Swift, back-end em Ruby on Rails e web em Vue.js.' },
              { place: 'Compass UOL', role: 'Desenvolvedor Mobile', period: 'mai 2023 – fev 2024', rank: 'Veterano', note: 'Flutter com integrações nativas, GraphQL, Clean Architecture, BLoC, Atomic Design e testes unitários.' },
              { place: 'Kobe', role: 'Desenvolvedor Fullstack, e-commerce', period: 'fev 2024 – jan 2025', rank: 'Elite', note: 'E-commerce multi-tenant em VTEX, Shopify e Magento: várias lojas e marcas numa só base de código. App da Vivara.' },
              { place: 'CI&T', role: 'Engenheiro de Software Sênior, Mobile', period: 'fev 2025 – atual', rank: 'Lenda', note: 'Promovido a Sênior em menos de um ano. Liderança técnica, mentoria, code reviews e decisões de arquitetura.' },
            ],
            visit: 'Visitar site', phone: 'Telefone', location: 'Localização', sending: 'Enviando...',
            sent: 'Mensagem enviada com sucesso! 🎉', failed: 'Erro ao enviar mensagem. Tente novamente.',
            copy: 'Copiar email', copied: 'Email copiado!', scroll: 'Role para explorar',
            journey: 'Trajetória', experience: 'anos de experiência', downloads: 'downloads no Rock in Rio', apps: 'apps no portfólio',
            sphere: 'Galeria 3D', list: 'Lista', drag: 'Arraste para girar', store: 'App Store', code: 'GitHub', previous: 'Anterior', next: 'Próximo',
            theme: 'Alternar tema', language: 'Switch to English', top: 'Voltar ao topo',
            dot: 'Soltar o ponto final', catch: 'Pegar o ponto final',
            trophies: 'Conquistas', unlocked: 'Conquista desbloqueada', hint: 'Há {{count}} conquistas escondidas aqui. Desbloqueie todas para ganhar o modo dourado.', gold: 'Modo Radiante liberado!',
            kicker: { about: 'Perfil do jogador', skills: 'Arsenal', projects: 'Seleção de agente', contact: 'Chama pro squad' },
            play: 'Iniciar partida', queue: 'Na fila: aberto a freelas e full-time', motto: 'Melhor do que ontem, pior do que amanhã.', history: 'Histórico de partidas', current: 'Partida em andamento', lock: 'Travar', select: 'Escolha seu agente (teclas 1 a 3)', commerce: 'E-commerce', ai: 'IA', medals: 'Medalhas', english: 'Inglês B2',
            medalList: ['MBA em Engenharia de Software Full-stack, Rocketseat (2024 – 2025)', 'AI Fluency: Framework & Foundations', 'Claude 101', 'Encontro Nacional do Programa de Educação Tutorial (PET)'],
            achievements: {
              explorer: { title: 'Explorador', hint: 'Chegue ao fim do site' },
              dot: { title: 'Headshot', hint: 'Acerte o ponto que quica' },
              curator: { title: 'Ace', hint: 'Confira todos os agentes e drops' },
              polyglot: { title: 'Poliglota', hint: 'Troque o idioma' },
              daynight: { title: 'Dia e noite', hint: 'Troque o tema' },
              contact: { title: 'Vamos conversar', hint: 'Copie meu email' }
            }
          },
          nav: {
            home: 'Início',
            about: 'Sobre',
            skills: 'Habilidades',
            projects: 'Projetos',
            contact: 'Contato'
          },
          hero: {
            greeting: 'Olá, eu sou',
            name: 'João Carlos Peliçon Ramos',
            title: 'Engenheiro Mobile Sênior',
            specialization: 'especializado em',
            tech: 'Flutter | Android | iOS',
            description: 'Construo aplicativos móveis excepcionais usando Flutter, Kotlin e Swift. Apaixonado por código limpo, arquitetura escalável e entrega de soluções inovadoras.',
            button: 'Veja meu trabalho',
          },
          about: {
            title: 'Sobre Mim',
            subtitle: 'Apaixonado por criar aplicativos mobile que fazem a diferença',
            description1: 'Com mais de 6 anos de experiência em desenvolvimento mobile, hoje sou Engenheiro de Software Sênior na CI&T, depois de passar por Jera Software, Compass UOL e Kobe, entregando aplicativos escaláveis e de alta qualidade. Minha jornada começou na faculdade de Ciência da Computação na UFMS (2018 a 2022), seguiu com um MBA em Engenharia de Software Full-stack na Rocketseat e virou paixão por criar aplicações móveis fluidas e performáticas.',
            description2: 'Sou especialista em Flutter, Kotlin e Swift, com experiência sólida em arquitetura limpa, gerenciamento de estado com Bloc, integração com APIs REST e GraphQL, e CI/CD. Flexível e adaptável, já trabalhei com diversas tecnologias como react, ruby on rails, node, vue.js, estou sempre pronto e adoro desafios, me empolgo em aprender novas tecnologias para entregar as soluções mais inovadoras.',
            traits: ['Proativo', 'Colaborativo', 'Adaptável', 'Resiliente'],
            features: [
              {
                title: 'Clean Architecture',
                description: 'Aplicação de MVVM, MVC e Clean Architecture com código limpo e escalável.'
              },
              {
                title: 'Inovação',
                description: 'Explorando novas tecnologias mobile e soluções criativas para desafios complexos.'
              },
              {
                title: 'Trabalho em Equipe',
                description: 'Colaboração efetiva em modelo ágil com cultura de feedbacks e diálogo aberto.'
              },
              {
                title: 'Melhoria Contínua',
                description: 'Dedicado ao aprendizado contínuo e evolução constante de habilidades.'
              }
            ]
          },
          projects: {
            title: 'Projetos em Destaque',
            subtitle: 'Alguns dos meus projetos recentes que demonstram minhas habilidades em desenvolvimento mobile',
            otherProjects: 'Outros Projetos',
            viewAll: 'Ver Todos os Projetos',
            items: [
              {
                title: 'Rock in Rio',
                description: 'App oficial do maior festival de música do mundo. Desenvolvido para iOS e Android com Flutter, incluindo lineup completo, agenda personalizada, mapa interativo do festival, notificações de shows e integração com redes sociais. Mais de 100k downloads. Atuei nele na Jera.',
              },
              {
                title: 'The Town',
                description: 'Aplicativo oficial do festival The Town São Paulo. Interface moderna com visualização de lineup, compra de ingressos, agenda de shows personalizada, mapa do evento e recursos de acessibilidade. Arquitetura Clean com testes unitários.',
              },
              {
                title: 'Veloe',
                description: 'App da tag de pedágio e estacionamento Veloe: pagamento de IPVA, licenciamento e multas, extratos, gestão de tags e clube de vantagens. App nativo Android e iOS com módulo em Flutter. Atuei nele na Compass UOL.',
              },
              {
                title: 'HubHouse',
                description: 'App para clientes de construtoras: chamados de assistência técnica, documentos do imóvel, pagamentos, jornada pós-venda, manual de manutenção, vistoria de entrega e avisos. Projeto freelance feito totalmente por mim, 100% em Flutter; hoje segue com o dono da empresa.',
              },
              {
                title: 'App de Gestão Esportiva',
                description: 'Aplicativo para academias e centros esportivos com agendamento de aulas, controle de frequência, planos de treino personalizados e integração com wearables para tracking de atividades.',
              },
              {
                title: 'Sistema de Ingressos',
                description: 'Plataforma de venda e validação de ingressos para eventos. QR Code dinâmico, validação offline, controle de acesso, relatórios em tempo real e integração com gateways de pagamento.',
              },
              { title: 'Prudential Seguros', description: 'App oficial para clientes da Prudential do Brasil: apólice e coberturas, beneficiários, pagamentos, extratos e acionamento do seguro em um só lugar. Atuo nele na CI&T.' },
              { title: 'Vivara', description: 'App oficial da joalheria Vivara: navegação por coleções e presentes e compra de anéis, colares, pulseiras, relógios e brincos. Atuei nele na época da Kobe.' },
              { title: 'Dinalícia', description: 'Site e sistema de vendas de uma loja de doces de Ponta Porã: cardápio, carrinho com pedido pelo WhatsApp, entrega, descontos e painel administrativo. Sou o owner: todo o projeto e o sistema foram feitos e são mantidos por mim.' }
            ]
          },
          skills: {
            title: 'Habilidades & Tecnologias',
            subtitle: 'Tecnologias e ferramentas que utilizo para criar aplicações de alta qualidade',
            techTitle: 'Tecnologias com as quais trabalho',
            categories: [
              {
                title: 'Mobile',
              },
              {
                title: 'Backend & Frontend',
              },
              {
                title: 'Arquitetura & DevOps',
              }
            ]
          },
          contact: {
            title: 'Entre em Contato',
            subtitle: 'Sempre aberto a novas oportunidades e projetos desafiadores. Vamos conversar sobre como podemos trabalhar juntos!',
            form: {
              title: 'Envie uma mensagem',
              firstName: 'Nome',
              firstNamePlaceholder: 'Seu nome',
              lastName: 'Sobrenome',
              lastNamePlaceholder: 'Seu sobrenome',
              email: 'Email',
              emailPlaceholder: 'seu.email@exemplo.com',
              subject: 'Assunto',
              subjectPlaceholder: 'Discussão de projeto',
              message: 'Mensagem',
              messagePlaceholder: 'Conte-me sobre seu projeto...',
              button: 'Enviar Mensagem'
            },
            connect: {
              title: 'Vamos nos conectar',
              description: 'Atualmente disponível para projetos freelance e oportunidades full-time. Se você tem um projeto em mente ou quer apenas conversar sobre tecnologia mobile, adoraria ouvir de você.',
              followMe: 'Me siga'
            },
            footer: '© 2026 João Carlos Peliçon Ramos. Desenvolvido com ❤️ usando React e Tailwind CSS.'
          }
        }
      }
    }
  });


const syncLang = (lng: string) => { document.documentElement.lang = lng; };
syncLang(i18n.language);
i18n.on('languageChanged', syncLang);

export default i18n;
