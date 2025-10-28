import { useEffect, useRef } from "react";
import { MessageBubble } from "./MessageBubble";
import { Skeleton } from "@/components/ui/skeleton";
import { MessageCircle } from "lucide-react";
import type { MessageWithUser, User } from "@shared/schema";

interface MessageListProps {
  messages: MessageWithUser[];
  currentUser: User;
  isLoading: boolean;
}

export function MessageList({ messages, currentUser, isLoading }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (isLoading) {
    return (
      <div className="flex-1 overflow-y-auto px-4 md:px-8 py-4">
        <div className="max-w-4xl mx-auto space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-start gap-3" data-testid={`skeleton-message-${i}`}>
              <Skeleton className="w-10 h-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-16 w-full max-w-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-sm space-y-4" data-testid="empty-state">
          <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center">
            <MessageCircle className="w-8 h-8 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold" data-testid="text-empty-title">
              No messages yet
            </h3>
            <p className="text-sm text-muted-foreground" data-testid="text-empty-description">
              Be the first to start the conversation! Send a message below to get things started.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 md:px-8 py-4" data-testid="message-list">
      <div className="max-w-4xl mx-auto space-y-3">
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            isCurrentUser={message.userId === currentUser.id}
          />
        ))}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
