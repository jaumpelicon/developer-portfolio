<div align="center">

# 🎮 João Peliçon — Portfólio

**Engenheiro Mobile Sênior · Flutter · Android · iOS**

*Minha carreira contada como uma partida competitiva.*

[![Ver o site](https://img.shields.io/badge/▶_INICIAR_PARTIDA-ver_o_site-ff5468?style=for-the-badge)](https://jaumpelicon.github.io/developer-portfolio/)

[![Deploy](https://github.com/jaumpelicon/developer-portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/jaumpelicon/developer-portfolio/actions/workflows/deploy.yml)
![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-3D-000000?logo=threedotjs&logoColor=white)

<img src="docs/screenshots/lobby.jpg" alt="Lobby: nome em 3D, status na fila e botão Iniciar partida" width="100%">

</div>

## 🕹️ Os rounds

### Seleção de agente
Os projetos em destaque viram agentes. Escolha com o mouse ou pelas teclas **1 a 4** e clique em **Travar** para abrir na loja.

<img src="docs/screenshots/agentes.jpg" alt="Seleção de agente com o app Prudential Seguros" width="100%">

### Histórico de partidas
A trajetória, da faculdade ao momento atual, com patentes de **Recruta** a **Lenda**.

<img src="docs/screenshots/historico.jpg" alt="Histórico de partidas: UFMS, Jera, Compass UOL, Kobe e CI&T" width="100%">

### Arsenal
As habilidades em barras de vida segmentadas.

<img src="docs/screenshots/arsenal.jpg" alt="Habilidades e tecnologias" width="100%">

### 📱 No celular

<p align="center">
  <img src="docs/screenshots/mobile-1.jpg" alt="Lobby no celular" width="32%">
  <img src="docs/screenshots/mobile-2.jpg" alt="Histórico no celular" width="32%">
  <img src="docs/screenshots/mobile-3.jpg" alt="Seleção de agente no celular" width="32%">
</p>

### ☀️ Tema claro

<img src="docs/screenshots/tema-claro.jpg" alt="Lobby no tema claro" width="100%">

## ✨ Efeitos

- **Nome em 3D:** as letras caem, quicam e reagem ao cursor.
- **Ponto final:** clique e ele sai quicando pela tela. Tente acertar.
- **HUD:** cursor em mira, marcador de acerto no clique e mapa tático em WebGL.
- **Movimento:** tipografia cinética, inclinação 3D, botões magnéticos, faixas que aceleram com a rolagem e galeria giratória.
- **Conquistas:** seis escondidas pelo site. Quem pega todas libera o **Modo Radiante**.
- **Acessível:** português e inglês, tema claro e escuro, e respeito à preferência de movimento reduzido.

## 🛠️ Stack

| Área | Tecnologias |
| --- | --- |
| Base | React 18, TypeScript, Vite |
| Visual | Tailwind CSS 4, Saira |
| Animação e 3D | Motion, three.js, React Three Fiber, WebGL |
| Conteúdo e contato | i18next, EmailJS |
| Entrega | GitHub Actions e GitHub Pages |

## 🚀 Rodando localmente

Requer Node.js 22.

```bash
git clone https://github.com/jaumpelicon/developer-portfolio.git
cd developer-portfolio
npm install
npm run dev   # http://localhost:3000/developer-portfolio/
```

Para o formulário de contato funcionar, copie `.env-example` para `.env` e preencha com as chaves do [EmailJS](https://www.emailjs.com/).

| Comando | O que faz |
| --- | --- |
| `npm run dev` | servidor de desenvolvimento |
| `npm run lint` | verificação de código |
| `npm run build` | checagem de tipos e build em `build/` |
| `npm run preview` | serve o build localmente |

Todo push na `main` passa por lint e build no GitHub Actions e é publicado automaticamente.

## 🗂️ Onde editar

| Arquivo | Conteúdo |
| --- | --- |
| `src/i18n.ts` | textos em português e inglês, trajetória e medalhas |
| `src/content.ts` | projetos, habilidades e links |
| `public/projects/` | ícones e telas dos apps |

## 📫 Chama pro squad

[LinkedIn](https://www.linkedin.com/in/pelicon-joao/) · [GitHub](https://github.com/jaumpelicon) · [peliconjoao@gmail.com](mailto:peliconjoao@gmail.com)

<div align="center"><em>“Melhor do que ontem, pior do que amanhã.”</em></div>
