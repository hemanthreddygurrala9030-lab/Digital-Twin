
'use client';

import { useState, useRef, useEffect, type ElementRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Bot, Loader2, Send, Sparkles, User } from 'lucide-react';
import { chat, ChatInput } from '@/ai/flows/chat';
import { ScrollArea } from '../ui/scroll-area';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { cn } from '@/lib/utils';
import {type Part, Role} from 'genkit';

type Message = {
  role: Role;
  content: Part[];
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<ElementRef<typeof ScrollArea>>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('div');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: [{text: input}] };
    const newMessages: Message[] = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const chatInput: ChatInput = {
        // The history needs to be an array of objects with role and content (which is an array of parts)
        history: newMessages.slice(0, -1).map(m => ({
          role: m.role,
          content: m.content,
        })),
        message: input,
      };

      const response = await chat(chatInput);
      const modelMessage: Message = { role: 'model', content: [{text: response.message}] };
      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      console.error('Chatbot error:', error);
      const errorMessage: Message = { role: 'model', content: [{text: "Sorry, I'm having trouble connecting. Please try again later."}] };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const getMessageText = (message: Message) => {
    const textPart = message.content.find(part => part.text);
    return textPart?.text || '';
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg bg-primary hover:bg-primary/90 transform hover:scale-110 transition-transform text-primary-foreground"
          size="icon"
        >
          <Sparkles className="h-8 w-8" />
        </Button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col sm:max-w-md p-0">
        <SheetHeader className="p-6 pb-4 border-b">
          <SheetTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Chat with your Digital Twin
          </SheetTitle>
        </SheetHeader>
        <ScrollArea className="flex-1" ref={scrollAreaRef}>
          <div className="space-y-6 p-6">
            {messages.map((message, index) => (
              <div
                key={index}
                className={cn('flex items-start gap-3', 
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                {message.role === 'model' && (
                  <Avatar className="h-8 w-8 border">
                    <AvatarFallback className="bg-muted"><Bot className="h-5 w-5 text-primary" /></AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn('max-w-[80%] rounded-xl p-3 text-sm',
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  )}
                >
                  <p>{getMessageText(message)}</p>
                </div>
                {message.role === 'user' && (
                  <Avatar className="h-8 w-8 border">
                    <AvatarFallback><User className="h-5 w-5" /></AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-3">
                 <Avatar className="h-8 w-8 border">
                    <AvatarFallback className="bg-muted"><Bot className="h-5 w-5 text-primary" /></AvatarFallback>
                  </Avatar>
                <div className="bg-muted p-3 rounded-xl">
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                </div>
              </div>
            )}
             {messages.length === 0 && (
              <div className="text-center text-muted-foreground text-sm py-8">
                Ask me anything about your digital habits!
              </div>
            )}
          </div>
        </ScrollArea>
        <div className="flex items-center gap-2 border-t p-4 bg-muted/50">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
            placeholder="Ask anything..."
            disabled={isLoading}
            className="bg-background"
          />
          <Button onClick={handleSend} disabled={isLoading || !input.trim()} size="icon">
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

