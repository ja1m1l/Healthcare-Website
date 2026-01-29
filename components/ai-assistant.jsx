"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { Bot, MessageCircle, User } from "lucide-react"

export default function AIAssistant() {
  const [q, setQ] = useState("")
  const [a, setA] = useState("")
  const [loading, setLoading] = useState(false)
  const [conversation, setConversation] = useState([])

  async function ask() {
    if (!q.trim()) return
    setLoading(true)
    
    const userMessage = { role: "user", content: q }
    const newConversation = [...conversation, userMessage]
    setConversation(newConversation)
    
    try {
      console.log("Testing Gemini API first...")
      
      // Test the Gemini API directly
      const testRes = await fetch("/api/test-gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q }),
      })
      
      const testData = await testRes.json()
      console.log("Gemini test response:", testData)
      
      if (testRes.ok && testData.success) {
        // Gemini API works, use the real assistant
        const res = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: q }),
        })
        
        const data = await res.json()
        console.log("Assistant API response:", data)
        
        if (!res.ok) throw new Error(data?.error || "Failed")
        
        const aiMessage = { role: "assistant", content: data.response }
        setConversation([...newConversation, aiMessage])
        setA(data.response)
        setQ("")
      } else {
        // Use test response if Gemini API fails
        const aiMessage = { role: "assistant", content: testData.response || "API test failed" }
        setConversation([...newConversation, aiMessage])
        setA(testData.response || "API test failed")
        setQ("")
        
        if (!testRes.ok) {
          toast.error(`API Error: ${testData.error || "Unknown error"}`)
        }
      }
    } catch (err) {
      console.error("Error in AI Assistant:", err)
      toast.error(err.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      ask()
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-sm card-medical card-medical-hover transition-all duration-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <div className="icon-container">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">AI Health Assistant</h2>
        
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="min-h-[300px] max-h-[400px] overflow-y-auto space-y-4 p-4 bg-gray-50 rounded-lg">
            {conversation.length === 0 ? (
              <div className="text-center text-muted-foreground py-8">
                <MessageCircle className="w-12 h-12 mx-auto mb-4 text-blue-600" />
                <p>Ask me anything about general health topics!</p>
                <p className="text-sm mt-2">Remember: I provide general information only.</p>
              </div>
            ) : (
              conversation.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.role === "assistant" && (
                    <div className="icon-container-sm flex-shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground ml-auto"
                        : "bg-amber-50/80 text-foreground"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>
                  {message.role === "user" && (
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-primary" />
                    </div>
                  )}
                </div>
              ))
            )}
            {loading && (
              <div className="flex gap-3 justify-start">
                <div className="icon-container-sm flex-shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-amber-50/80 p-3 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div className="flex gap-2">
            <Textarea
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask a general health question..."
              className="flex-1 min-h-[80px] resize-none"
              disabled={loading}
            />
            <Button 
              onClick={ask} 
              disabled={loading || !q.trim()}
              className="btn-medical self-end"
            >
              {loading ? "Thinking..." : "Ask"}
            </Button>
          </div>
          
          <div className="text-xs text-muted-foreground bg-amber-50 p-3 rounded-lg">
            <p className="font-medium text-blue-600 mb-1">Important Disclaimer:</p>
            <p>This AI provides general health information only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult with a qualified healthcare provider for any medical concerns.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
