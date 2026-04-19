// AI Service for handling chat interactions
// Configured to use RapidAPI ChatGPT-42

export interface AIResponse {
  content: string
  error?: string
}

export async function getAIResponse(message: string, context?: string): Promise<AIResponse> {
  try {
    // Try RapidAPI first
    const rapidApiKey = import.meta.env.VITE_RAPIDAPI_KEY
    
    if (rapidApiKey) {
      return await callRapidAPI(message, context)
    }

    // Fallback to mock response
    return generateMockResponse(message)
  } catch (error) {
    return {
      content: '',
      error: error instanceof Error ? error.message : 'Failed to get AI response',
    }
  }
}

async function callRapidAPI(message: string, context: string | undefined): Promise<AIResponse> {
  const apiKey = import.meta.env.VITE_RAPIDAPI_KEY
  const host = import.meta.env.VITE_RAPIDAPI_HOST || 'chatgpt-42.p.rapidapi.com'
  const endpoint = import.meta.env.VITE_RAPIDAPI_ENDPOINT || '/gpt4o'

  const systemPrompt = `You are an AI mentor for startup founders using the Startup Garage app. You help with:
- Task prioritization and execution
- Founder mindset and motivation
- Investor pitching and fundraising strategy
- User validation and product development
- Metrics and KPI tracking

Be concise, actionable, and encouraging. Keep responses to 2-3 sentences max.
${context ? `\nContext: ${context}` : ''}`

  try {
    const response = await fetch(`https://${host}${endpoint}`, {
      method: 'POST',
      headers: {
        'x-rapidapi-key': apiKey || '',
        'x-rapidapi-host': host,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message },
        ],
        web_access: false,
      }),
    })

    if (!response.ok) {
      throw new Error(`RapidAPI error: ${response.statusText}`)
    }

    const data = await response.json()
    
    // Extract content from response
    const content = data.choices?.[0]?.message?.content || 
                   data.message?.content || 
                   data.result || 
                   data.reply ||
                   ''

    if (!content) {
      throw new Error('No content in response')
    }

    return { content }
  } catch (error) {
    console.error('RapidAPI Error:', error)
    return {
      content: '',
      error: error instanceof Error ? error.message : 'RapidAPI request failed',
    }
  }
}

function generateMockResponse(message: string): AIResponse {
  const mockResponses: Record<string, string> = {
    validation: 'Start with your riskiest assumption. Validate it with 5-10 real users this week. Recorded interviews are gold—you\'ll catch subtle signals.',
    investors: 'Perfect timing to reach out. Lead with your traction metrics and one recent customer success story. Investors back momentum.',
    metrics: 'Track your top 3 metrics daily. If one drops, you fix it immediately. Everything else is noise right now.',
    motivation: 'You\'re 45% through your validation phase. This week\'s conversations will clarify your path. Stay curious, not defensive.',
    pitch: 'Problem → Solution → Traction → Market. That\'s the order. Make each one feel inevitable. Your deck should tell a story they can\'t ignore.',
    tasks: 'Break it into 2-3 outcomes, not activities. Outcomes are measurable. Activities are just things you did.',
    growth: 'One channel deep beats three channels shallow. Master paid ads, organic, or sales first. Then you\'ll have proof for the next one.',
    team: 'The best founders can sell, even if it\'s awkward at first. Make 5 calls today. You\'ll learn more than you will coding all week.',
  }

  const lowerMessage = message.toLowerCase()

  for (const [key, value] of Object.entries(mockResponses)) {
    if (lowerMessage.includes(key)) {
      return { content: value }
    }
  }

  // Default response
  return {
    content:
      'Great question! Focus on what moves your metrics. Every founder I know underestimates how much time validation saves them. What\'s your next step?',
  }
}

export function getContextForChat(state: any): string {
  const { tasks, startupProgress, streakDays } = state
  const activeTasks = tasks.filter((t: any) => t.status !== 'done').length

  return `Founder progress: ${startupProgress}% complete, ${streakDays}-day streak, ${activeTasks} active tasks.`
}
