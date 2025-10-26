import { useState, useEffect, useRef } from "react"
import { ChatMessage } from "./ChatMessage"
import { ChatInput } from "./ChatInput"
import { Sparkles, Target, Rocket, Lightbulb, MessageCircle } from "lucide-react"

interface Message {
  id: string
  text: string
  isUser: boolean
  isLoading?: boolean
}

const WELCOME_PROMPTS = [
  "I want to start a successful business",
  "I want to learn a new skill or language",
  "I have a personal fitness goal",
  "I want to achieve financial freedom",
]

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: "Hey there! 👋 I'm Achievio, your personal goal buddy!\n\nHere's how this works: We're going to have a quick conversation where you tell me about your goals and dreams. I'll ask you some questions to really understand what you want to achieve.\n\nThen, I'll create a personalized experience just for you - with visual goal trackers, motivational content, and everything you need to stay on track and crush your goals! 🚀\n\nSo... what's the big dream? What do you want to achieve?",
      isUser: false,
    },
  ])
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const simulateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("hey")) {
      return "Hey! 🎉 Great to meet you! Let's skip the small talk and jump into the good stuff - what's a goal you're excited to achieve?"
    }

    if (lowerMessage.includes("business") || lowerMessage.includes("startup") || lowerMessage.includes("company") || lowerMessage.includes("entrepreneur")) {
      return "Awesome! 🎯 A business goal - I love it! Tell me more:\n\n• What kind of business do you want to build?\n• What's your timeline - when do you want to launch or hit your first milestone?\n• What would success look like for you?\n\nThe more details you share, the better I can personalize your Achievio experience!"
    }

    if (lowerMessage.includes("learn") || lowerMessage.includes("skill") || lowerMessage.includes("study") || lowerMessage.includes("language")) {
      return "Learning goals are my favorite! 📚✨ Let's get specific:\n\n• What skill or subject do you want to master?\n• Why is this important to you?\n• How much time can you dedicate to learning each day/week?\n\nI'll use this to create a custom learning tracker and motivational content for you!"
    }

    if (lowerMessage.includes("fitness") || lowerMessage.includes("health") || lowerMessage.includes("workout") || lowerMessage.includes("weight")) {
      return "Yes! 💪 Health goals are so important! Help me understand:\n\n• What's your specific fitness goal? (lose weight, build muscle, run a marathon, etc.)\n• What's your why - what's driving this goal?\n• When do you want to achieve it by?\n\nI'll set up personalized trackers and reminders to keep you motivated!"
    }

    if (lowerMessage.includes("financial") || lowerMessage.includes("money") || lowerMessage.includes("save") || lowerMessage.includes("invest")) {
      return "Smart! 💰 Financial goals are life-changing! Let's dig in:\n\n• What's your financial goal? (save $X, invest, pay off debt, etc.)\n• What's your target date?\n• What will achieving this enable you to do?\n\nI'll create visual progress trackers and milestones to help you stay on course!"
    }

    if (lowerMessage.includes("goal") || lowerMessage.includes("achieve") || lowerMessage.includes("want to")) {
      return "I can feel your excitement! 🔥 Let's make this crystal clear:\n\n• What exactly do you want to achieve?\n• Why does this matter to you?\n• When do you want to accomplish this?\n\nThe clearer your goal, the better I can help you visualize it and track your progress!"
    }

    if (lowerMessage.includes("help") || lowerMessage.includes("how") || lowerMessage.includes("what")) {
      return "I'm here to understand YOUR goals! 🎯 Just tell me:\n\n• What do you want to achieve?\n• What area of life? (career, health, learning, relationships, finances, etc.)\n• What would make you feel proud and accomplished?\n\nOnce I know your goals, I'll build a custom dashboard with trackers, visuals, and motivation to help you succeed!"
    }

    // Default follow-up questions
    const responses = [
      "That's interesting! 🌟 Tell me more about this:\n\n• What does success look like for this goal?\n• Why is this important to you right now?\n• What's your timeline?\n\nThis will help me create the perfect personalized experience for you!",
      "I love it! 🚀 Let's get specific so I can create amazing content for you:\n\n• What's the end result you're hoping for?\n• How will you know when you've achieved it?\n• What's driving this goal?\n\nShare more details!",
      "Awesome! 🎨 The more you share, the better your personalized Achievio experience will be:\n\n• What's the specific outcome you want?\n• What obstacles might get in your way?\n• How committed are you to making this happen?\n\nLet's make this real!",
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  const handleSendMessage = async (message: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text: message,
      isUser: true,
    }
    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    const loadingMessage: Message = {
      id: `loading-${Date.now()}`,
      text: "",
      isUser: false,
      isLoading: true,
    }
    setMessages((prev) => [...prev, loadingMessage])

    await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 800))

    setMessages((prev) => {
      const withoutLoading = prev.filter((msg) => msg.id !== loadingMessage.id)
      return [
        ...withoutLoading,
        {
          id: `ai-${Date.now()}`,
          text: simulateAIResponse(message),
          isUser: false,
        },
      ]
    })
    setIsLoading(false)
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-purple-950 dark:via-indigo-950 dark:to-blue-950">
      {/* Header */}
      <div className="border-b border-purple-200/50 dark:border-purple-800/50 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md shadow-sm">
        <div className="max-w-4xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-full blur-lg opacity-50 animate-pulse"></div>
                <div className="relative bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 p-2 rounded-full">
                  <Rocket className="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                  Achievio
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  Your goal buddy who makes success fun! ✨
                </p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-full border border-purple-200 dark:border-purple-800">
              <MessageCircle className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-xs font-semibold text-purple-700 dark:text-purple-300">
                Setup Conversation
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="border-b border-blue-200/50 dark:border-blue-800/50 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30">
        <div className="max-w-4xl mx-auto px-6 py-3">
          <div className="flex items-start gap-3">
            <div className="mt-0.5">
              <Lightbulb className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-blue-900 dark:text-blue-100 font-medium">
                We'll chat for a few minutes about your goals
              </p>
              <p className="text-xs text-blue-700 dark:text-blue-300 mt-0.5">
                Then I'll create personalized trackers, visualizations, and motivational content to help you succeed!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message.text}
              isUser={message.isUser}
              isLoading={message.isLoading}
            />
          ))}

          {/* Suggested prompts */}
          {messages.length === 1 && (
            <div className="mt-12 space-y-4">
              <div className="text-center space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  <p className="text-base font-semibold text-gray-700 dark:text-gray-300">
                    What do you want to achieve?
                  </p>
                  <Sparkles className="h-5 w-5 text-pink-600 dark:text-pink-400" />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Choose a category or describe your own goal:
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                {WELCOME_PROMPTS.map((prompt, index) => {
                  const icons = [Target, Sparkles, Rocket, Target]
                  const Icon = icons[index]
                  const gradients = [
                    "from-purple-500 to-pink-500",
                    "from-pink-500 to-orange-500",
                    "from-blue-500 to-purple-500",
                    "from-green-500 to-teal-500",
                  ]
                  return (
                    <button
                      key={index}
                      onClick={() => handleSendMessage(prompt)}
                      disabled={isLoading}
                      className="group relative px-5 py-4 text-sm font-medium text-left border-2 border-gray-200 dark:border-gray-700 rounded-2xl hover:border-transparent hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-white dark:bg-gray-800 hover:scale-105"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-r ${gradients[index]} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity`}></div>
                      <div className="relative flex items-center gap-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${gradients[index]} text-white`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="text-gray-700 dark:text-gray-200">{prompt}</span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
    </div>
  )
}
