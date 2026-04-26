'use client'

import { useState, useEffect, useRef } from 'react'
import { sendChatMessage, ChatMessage, NDAFields } from '@/lib/api'

interface ChatPanelProps {
  onFieldsUpdate: (fields: NDAFields) => void
  showForm: boolean
  onToggleForm: () => void
}

export default function ChatPanel({ onFieldsUpdate, showForm, onToggleForm }: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const greetingFetched = useRef(false)

  useEffect(() => {
    if (greetingFetched.current) return
    greetingFetched.current = true

    setLoading(true)
    sendChatMessage([])
      .then((res) => {
        const aiMsg: ChatMessage = { role: 'assistant', content: res.reply }
        setMessages([aiMsg])
        if (res.fields) onFieldsUpdate(res.fields)
      })
      .catch(() => setError('Could not connect to AI. Please refresh the page.'))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function handleSend() {
    const text = input.trim()
    if (!text || loading) return

    const userMsg: ChatMessage = { role: 'user', content: text }
    const nextMessages = [...messages, userMsg]
    setMessages(nextMessages)
    setInput('')
    setLoading(true)
    setError(null)

    try {
      const res = await sendChatMessage(nextMessages)
      const aiMsg: ChatMessage = { role: 'assistant', content: res.reply }
      setMessages((prev) => [...prev, aiMsg])
      if (res.fields) onFieldsUpdate(res.fields)
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Chat header with form toggle */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200 bg-white flex-shrink-0">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">AI Assistant</span>
        <button
          onClick={onToggleForm}
          className="text-xs font-medium transition-colors flex items-center gap-1 text-[#888888] hover:text-[#032147]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-3.5 h-3.5"
          >
            <path d="M2.695 14.763l-1.262 3.154a.5.5 0 00.65.65l3.155-1.262a4 4 0 001.343-.885L17.5 5.5a2.121 2.121 0 00-3-3L3.58 13.42a4 4 0 00-.885 1.343z" />
          </svg>
          {showForm ? 'Hide fields' : 'Edit fields'}
        </button>
      </div>

      {/* Message thread */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'text-white rounded-br-sm'
                  : 'text-slate-800 bg-slate-100 rounded-bl-sm'
              }`}
              style={msg.role === 'user' ? { backgroundColor: '#209dd7' } : undefined}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-100 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5 items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.3s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.15s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" />
            </div>
          </div>
        )}

        {error && (
          <div className="text-xs text-red-500 text-center px-2">{error}</div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="flex-shrink-0 border-t border-slate-200 p-3 bg-white">
        <div className="flex gap-2 items-end">
          <textarea
            ref={inputRef}
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 resize-none placeholder:text-slate-400 focus:outline-none focus:ring-2 transition"
            style={{ '--tw-ring-color': '#209dd7' } as React.CSSProperties}
            placeholder="Type a message… (Enter to send)"
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onInput={(e) => {
              const el = e.currentTarget
              el.style.height = 'auto'
              el.style.height = `${Math.min(el.scrollHeight, 120)}px`
            }}
            disabled={loading}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="rounded-xl p-2.5 text-white flex-shrink-0 transition-opacity disabled:opacity-40"
            style={{ backgroundColor: '#209dd7' }}
            aria-label="Send message"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path d="M3.105 2.289a.75.75 0 00-.826.95l1.414 4.925A1.5 1.5 0 005.135 9.25h6.115a.75.75 0 010 1.5H5.135a1.5 1.5 0 00-1.442 1.086l-1.414 4.926a.75.75 0 00.826.95 28.896 28.896 0 0015.293-7.154.75.75 0 000-1.114A28.897 28.897 0 003.105 2.289z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
