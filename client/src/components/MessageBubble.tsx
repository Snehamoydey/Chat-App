import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { MessageWithUser } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

interface MessageBubbleProps {
  message: MessageWithUser;
  isCurrentUser: boolean;
}

export function MessageBubble({ message, isCurrentUser }: MessageBubbleProps) {
  const initials = message.user.firstName && message.user.lastName
    ? `${message.user.firstName[0]}${message.user.lastName[0]}`
    : message.user.email?.[0]?.toUpperCase() || "U";

  const displayName = message.user.firstName && message.user.lastName
    ? `${message.user.firstName} ${message.user.lastName}`
    : message.user.email || "Unknown User";

  const timestamp = message.createdAt
    ? formatDistanceToNow(new Date(message.createdAt), { addSuffix: true })
    : "";

  if (isCurrentUser) {
    return (
      <div className="flex items-start justify-end gap-3" data-testid={`message-${message.id}`}>
        <div className="flex-1 flex flex-col items-end max-w-lg">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-xs font-mono text-muted-foreground" data-testid={`timestamp-${message.id}`}>
              {timestamp}
            </span>
            <span className="text-sm font-semibold" data-testid={`sender-${message.id}`}>
              You
            </span>
          </div>
          <div 
            className="inline-block px-4 py-2 rounded-2xl rounded-tr-sm bg-primary text-primary-foreground"
            data-testid={`bubble-${message.id}`}
          >
            <p className="text-base leading-relaxed whitespace-pre-wrap break-words">
              {message.content}
            </p>
          </div>
        </div>
        <Avatar className="w-10 h-10" data-testid={`avatar-${message.id}`}>
          <AvatarImage src={message.user.profileImageUrl || undefined} alt={displayName} className="object-cover" />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3" data-testid={`message-${message.id}`}>
      <Avatar className="w-10 h-10" data-testid={`avatar-${message.id}`}>
        <AvatarImage src={message.user.profileImageUrl || undefined} alt={displayName} className="object-cover" />
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <div className="flex-1 max-w-lg">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-sm font-semibold" data-testid={`sender-${message.id}`}>
            {displayName}
          </span>
          <span className="text-xs font-mono text-muted-foreground" data-testid={`timestamp-${message.id}`}>
            {timestamp}
          </span>
        </div>
        <div 
          className="inline-block px-4 py-2 rounded-2xl rounded-tl-sm bg-card border border-card-border"
          data-testid={`bubble-${message.id}`}
        >
          <p className="text-base leading-relaxed whitespace-pre-wrap break-words">
            {message.content}
          </p>
        </div>
      </div>
    </div>
  );
}
