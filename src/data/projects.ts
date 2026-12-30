import { Project } from '~/types'

export const projects: Project[] = [
  {
    name: 'LLMate',
    description:
      'A self-hosted chat for 19 free-tier AI models from Gemini, Groq and Cloudflare. You deploy your own copy, and an access token keeps everyone else out.',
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
      'Frontend interview questions with answers, sorted by topic and difficulty. Read through them or quiz yourself on a random ten.',
    screenshot: '/projects/fe-prep.webp',
    liveUrl: 'https://fe-prep.themindhopper.com',
    repoUrl: 'https://github.com/willamesoares/fe-prep-home',
  },
]
