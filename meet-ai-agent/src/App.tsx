import { useState } from 'react'
import { Video, Mic, MicOff, VideoOff, Phone, Users, MessageSquare, Settings, Monitor, Grid } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import './App.css'

function App() {
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOff, setIsVideoOff] = useState(false)
  const [activeTab, setActiveTab] = useState('participants')
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: 'AI Assistant', message: 'Welcome to the meeting! I can help you with transcription, summaries, and action items.', time: '10:00 AM' },
    { id: 2, sender: 'John Doe', message: 'Thanks! This is great.', time: '10:01 AM' }
  ])
  const [newMessage, setNewMessage] = useState('')

  const participants = [
    { id: 1, name: 'You', status: 'active', isSpeaking: false },
    { id: 2, name: 'AI Assistant', status: 'active', isSpeaking: true },
    { id: 3, name: 'John Doe', status: 'active', isSpeaking: false },
    { id: 4, name: 'Jane Smith', status: 'active', isSpeaking: false },
  ]

  const aiInsights = [
    { type: 'summary', content: 'Meeting started at 10:00 AM. Discussing Q4 project roadmap.' },
    { type: 'action', content: 'Action Item: John to prepare budget proposal by Friday' },
    { type: 'note', content: 'Key Decision: Approved new feature timeline' }
  ]

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setChatMessages([...chatMessages, {
        id: chatMessages.length + 1,
        sender: 'You',
        message: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }])
      setNewMessage('')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="flex flex-col h-screen">
        <header className="bg-slate-900 bg-opacity-80 backdrop-blur-sm border-b border-slate-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Video className="w-6 h-6 text-purple-400" />
                <h1 className="text-2xl font-bold text-white">Meet AI Agent</h1>
              </div>
              <Badge variant="outline" className="bg-green-500 bg-opacity-20 text-green-400 border-green-500">
                Live
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-300">Meeting ID: 123-456-789</span>
            </div>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          <div className="flex-1 flex flex-col">
            <div className="flex-1 p-6 grid grid-cols-2 gap-4 overflow-auto">
              <Card className="bg-slate-800 border-slate-700 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-blue-600 opacity-20"></div>
                <div className="relative z-10 text-center">
                  <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-purple-400">
                    <AvatarFallback className="bg-purple-600 text-white text-2xl">AI</AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-semibold text-white">AI Assistant</h3>
                  <Badge className="mt-2 bg-green-500 text-white">Speaking</Badge>
                </div>
              </Card>

              <Card className="bg-slate-800 border-slate-700 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800"></div>
                <div className="relative z-10 text-center">
                  <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-slate-600">
                    <AvatarFallback className="bg-slate-600 text-white text-2xl">JD</AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-semibold text-white">John Doe</h3>
                </div>
              </Card>

              <Card className="bg-slate-800 border-slate-700 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800"></div>
                <div className="relative z-10 text-center">
                  <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-slate-600">
                    <AvatarFallback className="bg-slate-600 text-white text-2xl">JS</AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-semibold text-white">Jane Smith</h3>
                </div>
              </Card>

              <Card className="bg-slate-800 border-slate-700 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 opacity-30"></div>
                <div className="relative z-10 text-center">
                  <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-blue-400">
                    <AvatarFallback className="bg-blue-600 text-white text-2xl">YO</AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-semibold text-white">You</h3>
                  {isVideoOff && (
                    <Badge variant="outline" className="mt-2 bg-red-500 bg-opacity-20 text-red-400 border-red-500">
                      Video Off
                    </Badge>
                  )}
                </div>
              </Card>
            </div>

            <div className="bg-slate-900 bg-opacity-80 backdrop-blur-sm border-t border-slate-700 px-6 py-4">
              <div className="flex items-center justify-center gap-4">
                <Button
                  size="lg"
                  variant={isMuted ? "destructive" : "secondary"}
                  className={isMuted ? "bg-red-600 hover:bg-red-700" : "bg-slate-700 hover:bg-slate-600"}
                  onClick={() => setIsMuted(!isMuted)}
                >
                  {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </Button>

                <Button
                  size="lg"
                  variant={isVideoOff ? "destructive" : "secondary"}
                  className={isVideoOff ? "bg-red-600 hover:bg-red-700" : "bg-slate-700 hover:bg-slate-600"}
                  onClick={() => setIsVideoOff(!isVideoOff)}
                >
                  {isVideoOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
                </Button>

                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-slate-700 hover:bg-slate-600"
                >
                  <Monitor className="w-5 h-5" />
                </Button>

                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-slate-700 hover:bg-slate-600"
                >
                  <Grid className="w-5 h-5" />
                </Button>

                <Button
                  size="lg"
                  variant="destructive"
                  className="bg-red-600 hover:bg-red-700"
                >
                  <Phone className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>

          <div className="w-96 bg-slate-900 bg-opacity-80 backdrop-blur-sm border-l border-slate-700 flex flex-col">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
              <TabsList className="grid w-full grid-cols-3 bg-slate-800 border-b border-slate-700 rounded-none">
                <TabsTrigger value="participants" className="data-[state=active]:bg-purple-600">
                  <Users className="w-4 h-4 mr-2" />
                  People
                </TabsTrigger>
                <TabsTrigger value="chat" className="data-[state=active]:bg-purple-600">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Chat
                </TabsTrigger>
                <TabsTrigger value="ai" className="data-[state=active]:bg-purple-600">
                  <Settings className="w-4 h-4 mr-2" />
                  AI
                </TabsTrigger>
              </TabsList>

              <TabsContent value="participants" className="flex-1 overflow-auto p-4 mt-0">
                <div className="space-y-3">
                  {participants.map((participant) => (
                    <Card key={participant.id} className="bg-slate-800 border-slate-700 p-3">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-purple-600 text-white">
                            {participant.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-white">{participant.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <div className={`w-2 h-2 rounded-full ${participant.isSpeaking ? 'bg-green-500 animate-pulse' : 'bg-slate-600'}`}></div>
                            <span className="text-xs text-slate-400">
                              {participant.isSpeaking ? 'Speaking' : 'Active'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="chat" className="flex-1 flex flex-col mt-0">
                <div className="flex-1 overflow-auto p-4 space-y-3">
                  {chatMessages.map((msg) => (
                    <div key={msg.id} className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-purple-400">{msg.sender}</span>
                        <span className="text-xs text-slate-500">{msg.time}</span>
                      </div>
                      <Card className="bg-slate-800 border-slate-700 p-3">
                        <p className="text-sm text-slate-200">{msg.message}</p>
                      </Card>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t border-slate-700">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type a message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="bg-slate-800 border-slate-700 text-white placeholder-slate-500"
                    />
                    <Button onClick={handleSendMessage} className="bg-purple-600 hover:bg-purple-700">
                      Send
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="ai" className="flex-1 overflow-auto p-4 mt-0">
                <div className="space-y-4">
                  <Card className="bg-gradient-to-br from-purple-600 to-blue-600 border-0 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Settings className="w-5 h-5 text-white" />
                      <h3 className="font-semibold text-white">AI Assistant Active</h3>
                    </div>
                    <p className="text-sm text-purple-100">
                      Recording and analyzing meeting in real-time
                    </p>
                  </Card>

                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">Live Insights</h4>
                    {aiInsights.map((insight, index) => (
                      <Card key={index} className="bg-slate-800 border-slate-700 p-3">
                        <div className="flex items-start gap-2">
                          <Badge 
                            variant="outline" 
                            className={
                              insight.type === 'action' 
                                ? 'bg-orange-500 bg-opacity-20 text-orange-400 border-orange-500' 
                                : insight.type === 'summary'
                                ? 'bg-blue-500 bg-opacity-20 text-blue-400 border-blue-500'
                                : 'bg-green-500 bg-opacity-20 text-green-400 border-green-500'
                            }
                          >
                            {insight.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-200 mt-2">{insight.content}</p>
                      </Card>
                    ))}
                  </div>

                  <Card className="bg-slate-800 border-slate-700 p-4">
                    <h4 className="text-sm font-semibold text-white mb-3">AI Features</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-300">Live Transcription</span>
                        <Badge className="bg-green-500 text-white">On</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-300">Auto Summary</span>
                        <Badge className="bg-green-500 text-white">On</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-300">Action Items</span>
                        <Badge className="bg-green-500 text-white">On</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-300">Smart Notes</span>
                        <Badge className="bg-green-500 text-white">On</Badge>
                      </div>
                    </div>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
