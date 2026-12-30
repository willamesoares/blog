import { Project } from '~/types'

export const projects: Project[] = [
  {
    name: 'LLMate',
    description:
      'A self-hosted chat for free-tier AI models from Gemini, Groq and Cloudflare. Deploy your own copy, ideally on Netlify, which it is built for, and an access token keeps everyone else out.',
    screenshot: '/projects/llmate.webp',
    liveUrl: 'https://llmate.themindhopper.com',
    repoUrl: 'https://github.com/willamesoares/llmate',
  },
  {
    name: 'Body Cast',
    description:
      'A 3D human body you can explore. Change an organ, bone or muscle and see which health conditions that change is commonly linked to. For learning, not medical advice.',
    screenshot: '/projects/body-cast.webp',
    liveUrl: 'https://body-cast.themindhopper.com',
  },
  {
    name: 'Flaguess',
    description:
      'A flag guessing game. Name the country behind each flag, use hints when you get stuck, and build streaks to score more.',
    screenshot: '/projects/flaguess.webp',
    liveUrl: 'https://flaguess.themindhopper.com',
  },
  {
    name: 'FE Prep Home',
    description:
      'Frontend interview questions and answers, drafted with AI, to read by topic or take as a quiz. Review them to learn and help the community at the same time.',
    screenshot: '/projects/fe-prep.webp',
    liveUrl: 'https://fe-prep.themindhopper.com',
    repoUrl: 'https://github.com/willamesoares/fe-prep-home',
  },
]
