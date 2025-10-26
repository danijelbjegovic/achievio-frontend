import { cn } from "@/lib/utils"
import { Bot, User } from "lucide-react"

interface ChatMessageProps {
  message: string
  isUser: boolean
  isLoading?: boolean
}

export function ChatMessage({ message, isUser, isLoading }: ChatMessageProps) {
  return (
    <div className={cn("flex w-full mb-6 gap-3 items-start", isUser ? "justify-end" : "justify-start")}>
      {!isUser && (
        <div className="relative shrink-0">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-md opacity-40"></div>
          <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-full">
            <Bot className="h-5 w-5 text-white" />
          </div>
        </div>
      )}

      <div
        className={cn(
          "max-w-[75%] rounded-2xl px-5 py-3 shadow-md relative",
          isUser
            ? "bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-purple-200/50 dark:shadow-purple-900/50"
            : "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700"
        )}
      >
        {isLoading ? (
          <div className="flex space-x-2 py-1">
            <div className="w-2.5 h-2.5 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2.5 h-2.5 bg-pink-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce"></div>
          </div>
        ) : (
          <p className="text-[15px] leading-relaxed whitespace-pre-wrap break-words">{message}</p>
        )}
      </div>

      {isUser && (
        <div className="relative shrink-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-md opacity-40"></div>
          <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-full">
            <User className="h-5 w-5 text-white" />
          </div>
        </div>
      )}
    </div>
  )
}
