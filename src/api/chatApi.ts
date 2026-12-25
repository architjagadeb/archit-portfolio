export interface ChatHistoryMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface ChatRequest {
  question: string
  history?: ChatHistoryMessage[]
}

export interface ChatResponse {
  answer: string
}

export async function sendChatMessage(request: ChatRequest): Promise<ChatResponse> {
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
  const endpoint = `${baseUrl.replace(/\/+$/, '')}/api/chat`

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    })

    if (res.status === 429) {
      throw new Error('That was a lot of questions. Please wait a minute and try again.')
    }
    if (!res.ok) throw new Error('I could not get an answer just now. Please try again in a moment.')

    return (await res.json()) as ChatResponse
  } catch (err: unknown) {
    // fetch throws a TypeError when the server cannot be reached at all.
    if (err instanceof TypeError) {
      throw new Error('I could not connect. Please check your internet and try again.')
    }
    throw err
  }
}
