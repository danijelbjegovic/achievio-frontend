import { useState, KeyboardEvent } from "react"
import { Send, Sparkles } from "lucide-react"

interface ChatInputProps {
  onSendMessage: (message: string) => void
  disabled?: boolean
}

export function ChatInput({ onSendMessage, disabled }: ChatInputProps) {
  const [message, setMessage] = useState("")

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message)
      setMessage("")
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="border-t border-purple-200/50 dark:border-purple-800/50 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md p-5">
      <div className="max-w-4xl mx-auto">
        <div className="relative">
          <div className="flex items-end gap-3">
            <div className="flex-1 relative">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Share your goals, ideas, or ask me anything..."
                disabled={disabled}
                rows={1}
                className="w-full resize-none rounded-2xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-5 py-4 pr-12 text-[15px] focus:outline-none focus:border-purple-500 dark:focus:border-purple-500 focus:ring-4 focus:ring-purple-100 dark:focus:ring-purple-900/30 disabled:opacity-50 disabled:cursor-not-allowed max-h-32 overflow-y-auto transition-all placeholder:text-gray-400 dark:placeholder:text-gray-500"
                style={{
                  minHeight: '52px',
                  height: 'auto',
                }}
                onInput={(e) => {
                  const target = e.target as HTMLTextAreaElement
                  target.style.height = 'auto'
                  target.style.height = target.scrollHeight + 'px'
                }}
              />
              {message.trim() && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  <Sparkles className="h-4 w-4 text-purple-400 animate-pulse" />
                </div>
              )}
            </div>
            <button
              onClick={handleSend}
              disabled={!message.trim() || disabled}
              className="relative h-[52px] w-[52px] shrink-0 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white shadow-lg hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200 flex items-center justify-center group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <Send className="h-5 w-5 relative z-10" />
            </button>
          </div>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-500 mt-3 text-center">
          Press <kbd className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 rounded border border-gray-300 dark:border-gray-700 font-mono text-[11px]">Enter</kbd> to send, <kbd className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 rounded border border-gray-300 dark:border-gray-700 font-mono text-[11px]">Shift + Enter</kbd> for new line
        </p>
      </div>
    </div>
  )
}
