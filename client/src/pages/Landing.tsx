import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, Users, Zap } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-6 h-6 text-primary" data-testid="logo-icon" />
            <span className="text-lg font-semibold" data-testid="app-name">ChatApp</span>
          </div>
          <Button 
            onClick={() => window.location.href = "/api/login"}
            data-testid="button-login-header"
          >
            Log In
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-4xl w-full text-center space-y-12">
          {/* Hero Content */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight" data-testid="text-hero-title">
              Connect and Chat in Real-Time
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-hero-description">
              Join conversations, share ideas, and stay connected with people instantly. Experience seamless real-time messaging.
            </p>
            <div className="pt-4">
              <Button 
                size="lg" 
                className="text-base"
                onClick={() => window.location.href = "/api/login"}
                data-testid="button-get-started"
              >
                Get Started
              </Button>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 pt-8">
            <Card data-testid="card-feature-realtime">
              <CardHeader className="space-y-2">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-center">Real-time Updates</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Messages appear instantly. No refresh needed. Experience true real-time communication.
                </CardDescription>
              </CardContent>
            </Card>

            <Card data-testid="card-feature-simple">
              <CardHeader className="space-y-2">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                  <MessageCircle className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-center">Simple & Clean</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Intuitive interface focused on what matters - your conversations.
                </CardDescription>
              </CardContent>
            </Card>

            <Card data-testid="card-feature-community">
              <CardHeader className="space-y-2">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-center">Active Community</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  See who's online and join the conversation with active users.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p data-testid="text-footer">ChatApp - Real-time messaging made simple</p>
        </div>
      </footer>
    </div>
  );
}
