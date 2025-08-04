"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Send, Users, Bell, Search, Menu, X, ChevronDown, Moon, User } from "lucide-react"

// Ubah deklarasi `messages` dari `const` menjadi `useState`
const messagesData = [
  {
    id: 1,
    sender: "user",
    content: "Halo! Bagaimana cara menggunakan fitur AI di website ini?",
    timestamp: "14:25",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: 2,
    sender: "ai",
    content:
      "Halo! Selamat datang di Victie AI. Saya bisa membantu Anda dengan berbagai hal seperti coding, desain, dan konsultasi teknologi. Ada yang bisa saya bantu?",
    timestamp: "14:26",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: 3,
    sender: "user",
    content: "Saya ingin belajar React.js, dari mana saya harus mulai?",
    timestamp: "14:27",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: 4,
    sender: "ai",
    content:
      "Bagus! Untuk belajar React.js, saya sarankan langkah-langkah berikut:\n\n1. **Pahami JavaScript ES6+** terlebih dahulu\n2. **Pelajari konsep dasar React** (Components, Props, State)\n3. **Praktik dengan project kecil**\n4. **Pelajari React Hooks**\n5. **Eksplorasi ecosystem React**\n\nApakah Anda sudah familiar dengan JavaScript?",
    timestamp: "14:28",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: 5,
    sender: "user",
    content: "Sudah lumayan familiar, tapi masih bingung dengan konsep component dan props",
    timestamp: "14:29",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: 6,
    sender: "ai",
    content:
      "Tidak masalah! Mari saya jelaskan:\n\n**Component** adalah seperti fungsi yang mengembalikan UI. Bayangkan seperti LEGO block yang bisa digunakan berulang.\n\n**Props** adalah data yang dikirim ke component, seperti parameter pada fungsi.\n\nContoh sederhana:\n```jsx\nfunction Welcome(props) {\n  return <h1>Hello, {props.name}!</h1>\n}\n```\n\nApakah ini membantu?",
    timestamp: "14:30",
    avatar: "/placeholder.svg?height=32&width=32",
  },
]

export default function VictieWebsite() {
  const [messages, setMessages] = useState(messagesData)
  const [newMessage, setNewMessage] = useState("")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const now = new Date()
      const hours = now.getHours().toString().padStart(2, "0")
      const minutes = now.getMinutes().toString().padStart(2, "0")
      const newId = messages.length > 0 ? Math.max(...messages.map((m) => m.id)) + 1 : 1

      const userMessage = {
        id: newId,
        sender: "user",
        content: newMessage.trim(),
        timestamp: `${hours}:${minutes}`,
        avatar: "/placeholder.svg?height=32&width=32", // Avatar pengguna
      }

      setMessages((prevMessages) => [...prevMessages, userMessage])
      setNewMessage("")

      // Simulasi balasan AI setelah beberapa saat
      setTimeout(() => {
        const aiResponseId = newId + 1
        const aiResponse = {
          id: aiResponseId,
          sender: "ai",
          content: "Terima kasih atas pesan Anda! Saya sedang memprosesnya...",
          timestamp: `${hours}:${minutes}`,
          avatar: "/placeholder.svg?height=32&width=32", // Avatar AI
        }
        setMessages((prevMessages) => [...prevMessages, aiResponse])
      }, 1000) // Balasan AI setelah 1 detik
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {/* Navbar - Victie Style */}
      <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-pink-500">Victie</h1>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium">
                Home
              </a>
              <a href="#" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium">
                FAQ
              </a>
              <div className="relative group">
                <button className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium flex items-center">
                  Genre
                  <ChevronDown className="h-4 w-4 ml-1" />
                </button>
              </div>
              <a href="#" className="text-white px-3 py-2 text-sm font-medium">
                AI Chat
              </a>
            </nav>

            {/* Search Bar */}
            <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Cari buku / author"
                  className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-pink-500 focus:ring-pink-500"
                />
              </div>
            </div>

            {/* Right side */}
            <div className="hidden md:flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-gray-800">
                <Moon className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-gray-800">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-gray-800">
                <User className="h-4 w-4" />
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-300 hover:text-white hover:bg-gray-800"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-800 bg-gray-900">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a
                href="#"
                className="block px-3 py-2 text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white"
              >
                Home
              </a>
              <a
                href="#"
                className="block px-3 py-2 text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white"
              >
                FAQ
              </a>
              <a
                href="#"
                className="block px-3 py-2 text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white"
              >
                Genre
              </a>
              <a href="#" className="block px-3 py-2 text-base font-medium text-white hover:bg-gray-800">
                AI Chat
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Chat Room */}
      <main className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
        {/* Chat Header */}
        <div className="p-4 bg-gray-900 border-b border-gray-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src="/placeholder.svg?height=40&width=40" />
              <AvatarFallback className="bg-pink-600 text-white">AI</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="font-semibold text-lg text-white">Victie AI Assistant</h2>
              <div className="text-sm text-green-400 flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                Online - Siap membantu Anda
              </div>
            </div>
          </div>
          <div className="text-sm text-gray-400">
            <span className="hidden sm:inline">Powered by AI</span>
          </div>
        </div>

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-4 bg-gray-950">
          <div className="space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`flex space-x-3 max-w-[80%] ${message.sender === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
                >
                  <Avatar className="h-8 w-8 flex-shrink-0">
                    <AvatarImage src={message.avatar || "/placeholder.svg"} />
                    <AvatarFallback
                      className={message.sender === "user" ? "bg-pink-600 text-white" : "bg-gray-700 text-white"}
                    >
                      {message.sender === "user" ? "U" : "AI"}
                    </AvatarFallback>
                  </Avatar>
                  <div
                    className={`rounded-2xl p-4 ${
                      message.sender === "user"
                        ? "bg-gradient-to-r from-pink-600 to-pink-500 text-white rounded-br-md"
                        : "bg-gray-900 border border-gray-800 text-white rounded-bl-md"
                    }`}
                  >
                    <div className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</div>
                    <div className={`text-xs mt-2 ${message.sender === "user" ? "text-pink-100" : "text-gray-400"}`}>
                      {message.timestamp}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Message Input */}
        <div className="p-4 bg-gray-900 border-t border-gray-800">
          <div className="flex space-x-3">
            <Input
              placeholder="Ketik pesan Anda..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 rounded-full px-4 py-3 bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-pink-500 focus:ring-pink-500"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              className="rounded-full px-6 py-3 bg-gradient-to-r from-pink-600 to-pink-500 hover:from-pink-700 hover:to-pink-600 disabled:bg-gray-700"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <div className="text-xs text-gray-400 mt-2 text-center">
            Tekan Enter untuk mengirim, Shift+Enter untuk baris baru
          </div>
        </div>
      </main>

      {/* Footer - Victie Style */}
      <footer className="bg-gray-950 text-white py-12 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Content */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-pink-500 mr-2" />
              <h2 className="text-2xl font-bold text-white">Bergabunglah dan Berkembang Bersama Victie</h2>
            </div>
            <p className="text-gray-300 mb-2">Kami membuka pintu untuk 100 penulis generasi awal</p>
            <p className="text-gray-300 mb-4">
              Tak butuh viral. Dengan sistem monetisasi Victie, setiap cerita punya potensi.
            </p>
            <p className="text-gray-300 mb-6">Mulai dari hobi, berkembang menjadi penghasilan nyata.</p>

            <div className="flex items-center justify-center text-blue-400">
              <span className="text-2xl mr-2">✨</span>
              <p className="text-lg">Mulai menulis hari ini. Jadilah bagian dari masa depan industri cerita digital</p>
            </div>
          </div>

          {/* About Us Section */}
          <div className="border-t border-gray-800 pt-8">
            <h3 className="text-xl font-semibold text-center mb-8">About Us</h3>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <p className="text-gray-300 mb-4">
                  Victie, developed by <span className="text-blue-400">LGN Developer</span>
                </p>

                <div className="space-y-2">
                  <h4 className="font-semibold text-white">Kontak Kami:</h4>
                  <p className="text-gray-300">+62 859-2013-5766</p>
                  <p className="text-gray-300">+62 859-2013-5767</p>
                  <p className="text-gray-300">+62 859-2013-5768</p>
                  <p className="text-gray-300">support@victie.com</p>
                </div>
              </div>

              <div className="text-center">
                <h4 className="font-semibold text-white mb-4">Alamat:</h4>
                <div className="text-gray-300 space-y-1">
                  <p>Jl. Menjangan III no. 77,</p>
                  <p>Pondok Ranji, Ciputat Timur,</p>
                  <p>Tangerang Selatan, Banten</p>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">© 2025 Victie.com</p>
            <p className="text-blue-400 text-sm mt-2">
              <a href="#" className="hover:text-blue-300">
                Kebijakan Privasi
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
