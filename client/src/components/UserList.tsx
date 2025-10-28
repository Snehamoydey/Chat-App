import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";
import type { User } from "@shared/schema";

interface UserListProps {
  users: User[];
  currentUser: User;
}

export function UserList({ users, currentUser }: UserListProps) {
  // Show all users except current user
  const otherUsers = users.filter(u => u.id !== currentUser.id);
  const totalUsers = users.length;

  return (
    <Card className="h-full border-0 rounded-none" data-testid="user-list-panel">
      <CardHeader className="space-y-2 border-b">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-muted-foreground" />
          <CardTitle className="text-lg" data-testid="text-online-count">
            Online ({totalUsers})
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-2">
        {otherUsers.length === 0 ? (
          <div className="text-center py-8" data-testid="empty-users">
            <p className="text-sm text-muted-foreground">
              No other users online
            </p>
          </div>
        ) : (
          otherUsers.map((user) => {
            const initials = user.firstName && user.lastName
              ? `${user.firstName[0]}${user.lastName[0]}`
              : user.email?.[0]?.toUpperCase() || "U";

            const displayName = user.firstName && user.lastName
              ? `${user.firstName} ${user.lastName}`
              : user.email || "Unknown User";

            return (
              <div 
                key={user.id} 
                className="flex items-center gap-3 h-10"
                data-testid={`user-${user.id}`}
              >
                <div className="relative">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={user.profileImageUrl || undefined} alt={displayName} className="object-cover" />
                    <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                  </Avatar>
                  <div 
                    className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-status-online border-2 border-card"
                    data-testid={`status-${user.id}`}
                  />
                </div>
                <div className="flex-1 truncate">
                  <p className="text-sm font-medium truncate" data-testid={`name-${user.id}`}>
                    {displayName}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
