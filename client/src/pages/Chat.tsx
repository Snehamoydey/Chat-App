import { useEffect, useState, useCallback } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { MessageList } from "@/components/MessageList";
import { MessageInput } from "@/components/MessageInput";
import { UserList } from "@/components/UserList";
import { Button } from "@/components/ui/button";
import { MessageCircle, LogOut, Users, Menu, X } from "lucide-react";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { MessageWithUser, User } from "@shared/schema";

export default function Chat() {
  const { user, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [showUserList, setShowUserList] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState<User[]>([]);

  // Fetch messages
  const { data: messages = [], isLoading: messagesLoading } = useQuery<MessageWithUser[]>({
    queryKey: ["/api/messages"],
    enabled: !!user,
  });

  // Fetch online users
  const { data: users = [] } = useQuery<User[]>({
    queryKey: ["/api/users/online"],
    enabled: !!user,
    refetchInterval: 5000, // Poll every 5 seconds
  });

  // Update online users when data changes
  useEffect(() => {
    if (users) {
      setOnlineUsers(users);
    }
  }, [users]);

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      await apiRequest("POST", "/api/messages", { content });
    },
    onSuccess: () => {
      // No need to invalidate - WebSocket will broadcast the message to all clients including sender
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Setup WebSocket connection
  useEffect(() => {
    if (!user) return;

    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    const socket = new WebSocket(wsUrl);

    socket.onopen = () => {
      console.log("WebSocket connected");
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      if (data.type === "new_message" && data.message) {
        // Optimistically add the new message to the cache
        queryClient.setQueryData<MessageWithUser[]>(["/api/messages"], (oldMessages) => {
          if (!oldMessages) return [data.message];
          // Check if message already exists to avoid duplicates
          const exists = oldMessages.some(m => m.id === data.message.id);
          if (exists) return oldMessages;
          return [...oldMessages, data.message];
        });
      } else if (data.type === "user_joined" || data.type === "user_left") {
        // Invalidate online users query
        queryClient.invalidateQueries({ queryKey: ["/api/users/online"] });
      }
    };

    socket.onerror = (error) => {
      console.error("WebSocket error:", error);
      toast({
        title: "Connection Error",
        description: "Lost connection to chat server. Messages may be delayed.",
        variant: "destructive",
      });
    };

    socket.onclose = () => {
      console.log("WebSocket disconnected");
    };

    setWs(socket);

    return () => {
      socket.close();
    };
  }, [user, toast]);

  const handleSendMessage = useCallback((content: string) => {
    sendMessageMutation.mutate(content);
  }, [sendMessageMutation]);

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  // Redirect to login if not authenticated after loading
  useEffect(() => {
    if (!authLoading && !user) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [authLoading, user, toast]);

  if (authLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render chat until user is loaded
  if (!user) {
    return null;
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="h-16 border-b flex items-center justify-between px-4 md:px-8 bg-background z-10">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-6 h-6 text-primary" data-testid="logo-icon" />
          <span className="text-lg font-semibold" data-testid="app-name">ChatApp</span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setShowUserList(!showUserList)}
            data-testid="button-toggle-users"
          >
            {showUserList ? <X className="w-5 h-5" /> : <Users className="w-5 h-5" />}
          </Button>
          <Button
            variant="ghost"
            onClick={handleLogout}
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Log Out
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          <MessageList
            messages={messages}
            currentUser={user}
            isLoading={messagesLoading}
          />
          <MessageInput
            onSendMessage={handleSendMessage}
            disabled={sendMessageMutation.isPending}
          />
        </div>

        {/* User List Sidebar - Desktop */}
        <div className="hidden lg:block w-64 border-l bg-card">
          <UserList users={onlineUsers} currentUser={user} />
        </div>

        {/* User List Sidebar - Mobile Overlay */}
        {showUserList && (
          <div className="absolute inset-0 lg:hidden z-20 flex">
            <div 
              className="flex-1 bg-black/50"
              onClick={() => setShowUserList(false)}
              data-testid="overlay-users"
            />
            <div className="w-64 bg-card border-l">
              <UserList users={onlineUsers} currentUser={user} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
