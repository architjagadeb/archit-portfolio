import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp, X } from 'lucide-react'
import { sendChatMessage, ChatHistoryMessage } from '../api/chatApi'

interface AskArchitModalProps {
  isOpen: boolean
  onClose: () => void
}

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

const SUGGESTED_QUESTIONS = [
  'What did Archit do at IIT Ropar?',
  'What has Archit built?',
  'What is Archit studying?',
]

export default function AskArchitModal({ isOpen, onClose }: AskArchitModalProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Auto-scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (isOpen) {
      scrollToBottom()
      // Focus input on open after animation
      const timer = setTimeout(() => {
        inputRef.current?.focus()
      }, 300)
      return () => clearTimeout(timer)
    }
  }, [isOpen, messages, isLoading])

  // Handle Escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.documentElement.style.overflow = 'hidden'
    } else {
      document.documentElement.style.overflow = ''
    }
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [isOpen])

  const ask = async (text: string, earlier: Message[]) => {
    setErrorMessage(null)
    setIsLoading(true)

    // The question goes in its own field, so the history stops at the message before it.
    const history: ChatHistoryMessage[] = earlier.slice(-6).map((m) => ({
      role: m.role,
      content: m.content,
    }))

    try {
      const { answer } = await sendChatMessage({ question: text, history })
      setMessages((prev) => [
        ...prev,
        { id: `${Date.now()}-assistant`, role: 'assistant', content: answer },
      ])
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSend = (question = input) => {
    const text = question.trim()
    if (!text || isLoading) return
    setInput('')
    setMessages([...messages, { id: `${Date.now()}-user`, role: 'user', content: text }])
    ask(text, messages)
  }

  /** The unanswered question is already on screen, so it is only sent again. */
  const handleRetry = () => {
    const last = messages[messages.length - 1]
    if (last && !isLoading) ask(last.content, messages.slice(0, -1))
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-black/50 z-50"
          />

          <motion.div
            id="ask-archit-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Ask Archit"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[480px] md:w-[520px] max-w-full flex flex-col bg-canvas text-ink sm:border-l-2 border-edge"
          >
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b-2 border-edge">
              <div className="flex items-center gap-3">
                <span
                  className="w-11 h-11 rounded-lg border-2 border-edge bg-pop text-on-pop font-heading font-bold flex items-center justify-center"
                  aria-hidden="true"
                >
                  AJ
                </span>
                <div>
                  <h2 className="font-heading font-bold text-xl leading-tight tracking-tight">
                    Ask Archit
                  </h2>
                  <p className="text-sm text-ink-muted">An AI that has read my résumé</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Ask Archit"
                className="w-11 h-11 rounded-full border-2 border-edge bg-surface flex items-center justify-center hover:bg-surface-hover transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div data-lenis-prevent className="flex-1 overflow-y-auto px-5 sm:px-6 py-5">
              <div role="log" className="flex flex-col gap-4">
                <Bubble role="assistant">
                  Hi! Ask me about Archit&apos;s projects, internships, skills or studies.
                </Bubble>
                {messages.map((message) => (
                  <Bubble key={message.id} role={message.role}>
                    {message.content}
                  </Bubble>
                ))}
              </div>

              {messages.length === 0 && (
                <div className="mt-6 flex flex-col items-start gap-2.5">
                  <p className="text-sm text-ink-muted">Not sure what to ask?</p>
                  {SUGGESTED_QUESTIONS.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => handleSend(question)}
                      className="min-h-[44px] px-4 py-2 rounded-full border-2 border-edge bg-surface text-left text-[15px] font-medium transition-colors hover:bg-ink hover:text-canvas"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}

              {isLoading && (
                <p
                  className="mt-4 flex items-center gap-1.5 text-[15px] text-ink-muted"
                  role="status"
                >
                  Thinking
                  {[0, 0.15, 0.3].map((delay) => (
                    <span
                      key={delay}
                      className="w-1.5 h-1.5 rounded-full bg-ink-muted animate-bounce motion-reduce:animate-none"
                      style={{ animationDelay: `${delay}s` }}
                    />
                  ))}
                </p>
              )}

              {errorMessage && (
                <div
                  className="mt-4 rounded-[14px] border-2 border-rose-500 bg-surface p-4 text-[15px]"
                  role="alert"
                >
                  <p>{errorMessage}</p>
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="mt-1 min-h-[44px] font-medium underline decoration-pop decoration-[3px] underline-offset-[3px]"
                  >
                    Try again
                  </button>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div className="px-5 sm:px-6 py-4 border-t-2 border-edge">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleSend()
                }}
                className="relative flex items-center"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  aria-label="Your question"
                  placeholder="Ask about Archit"
                  maxLength={1000}
                  className="w-full h-[52px] rounded-full border-2 border-edge bg-surface pl-5 pr-14 text-base text-ink placeholder:text-ink-muted outline-none focus:ring-2 focus:ring-pop"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  aria-label="Send"
                  className="absolute right-1 w-11 h-11 rounded-full border-2 border-edge bg-pop text-on-pop flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ArrowUp size={18} strokeWidth={2.5} />
                </button>
              </form>
              <p className="mt-2.5 px-1 text-[13px] text-ink-muted">
                It&apos;s an AI, so it can get things wrong.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function Bubble({ role, children }: { role: Message['role']; children: ReactNode }) {
  const isUser = role === 'user'
  return (
    <div
      className={`max-w-[85%] rounded-[14px] border-2 border-edge px-4 py-3 text-base leading-relaxed whitespace-pre-wrap break-words ${
        isUser ? 'self-end rounded-br-sm bg-pop text-on-pop' : 'self-start rounded-bl-sm bg-surface'
      }`}
    >
      <span className="sr-only">{isUser ? 'You: ' : 'Ask Archit: '}</span>
      {typeof children === 'string' ? withBold(children) : children}
    </div>
  )
}

/** The AI sometimes marks words with **asterisks**. */
function withBold(text: string) {
  return text
    .split(/\*\*(.+?)\*\*/g)
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))
}
