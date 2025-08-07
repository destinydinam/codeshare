// About page for CodeShare
// Tells the story of how the app was built - vibe coded with Cursor AI in less than 4 hours

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ArrowLeft,
  Code,
  Clock,
  Zap,
  Twitter,
  Github,
  ExternalLink,
  Heart,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

// This page uses "I" instead of "we" to reflect that the project was built solo.

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Button variant="ghost" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Code className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold">CodeShare</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Hero Section */}
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="h-6 w-6 text-yellow-500" />
              <span className="text-lg font-medium text-yellow-600">
                Vibe Coded
              </span>
              <Sparkles className="h-6 w-6 text-yellow-500" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              The Story Behind
              <span className="text-primary"> CodeShare</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Built in less than 4 hours with Cursor AI. Sometimes the best code
              comes from a good vibe and a clear problem to solve.
            </p>
          </div>

          {/* The Tweet That Started It All */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Twitter className="h-5 w-5 text-blue-400" />
                The Tweet That Started It All
              </CardTitle>
              <CardDescription>
                This tweet from Sahaj perfectly captured the problem I wanted to
                solve
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center">
                <blockquote className="twitter-tweet" data-theme="dark">
                  <a href="https://twitter.com/iamsahaj_xyz/status/1953440476788412716"></a>
                </blockquote>
                <script
                  async
                  src="https://platform.twitter.com/widgets.js"
                  charSet="utf-8"
                ></script>
              </div>
            </CardContent>
          </Card>

          {/* The Solution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                The Solution
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg">
                I built CodeShare to be the simplest possible solution:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>
                  <strong>No accounts required</strong> - just upload and share
                </li>
                <li>
                  <strong>Universal access</strong> - works with any text editor
                </li>
                <li>
                  <strong>CLI-friendly</strong> - uses curl, the most universal
                  tool
                </li>
                <li>
                  <strong>Permanent storage</strong> - no expiration, no cleanup
                </li>
                <li>
                  <strong>Private files</strong> - optional access codes
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* The Build Process */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                The Build Process
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-2">Planning (1 hour)</h3>
                  <p className="text-muted-foreground">
                    Pondered the idea and decided on Next.js because I can.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Development (3 hours)</h3>
                  <p className="text-muted-foreground">
                    Built with Cursor AI in less than 4 hours. Used existing
                    tools instead of re-inventing the wheel.
                  </p>
                </div>
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Why curl?</h4>
                <p className="text-sm text-muted-foreground">
                  Too lazy to build a custom CLI tool. Curl is universal,
                  available everywhere, and does exactly what I need.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Tech Stack */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5 text-primary" />
                Tech Stack
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Frontend</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Next.js 15 with App Router</li>
                    <li>• TypeScript</li>
                    <li>• Tailwind CSS</li>
                    <li>• shadcn/ui components</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Backend</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• PostgreSQL with Drizzle ORM</li>
                    <li>• Oslo (Argon2id) for auth</li>
                    <li>• Direct file content storage</li>
                    <li>• REST API endpoints</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Tools</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Cursor AI for development</li>
                    <li>• curl for CLI access</li>
                    <li>• react-syntax-highlighter</li>
                    <li>• pnpm for package management</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Connect */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Built by Destiny Dinam
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg">
                Vibe coded with Cursor AI in less than 4 hours. Sometimes the
                best solutions come from a good vibe and a clear problem to
                solve.
              </p>
              <div className="flex items-center gap-4">
                <Link href="https://x.com/destinydinam" target="_blank">
                  <Button variant="outline" className="flex items-center gap-2">
                    <Twitter className="h-4 w-4" />
                    Follow on X
                  </Button>
                </Link>
                <Link href="https://github.com/destinydinam" target="_blank">
                  <Button variant="outline" className="flex items-center gap-2">
                    <Github className="h-4 w-4" />
                    GitHub
                  </Button>
                </Link>
                <Link
                  href="https://github.com/destinydinam/codeshare"
                  target="_blank"
                >
                  <Button variant="outline" className="flex items-center gap-2">
                    <ExternalLink className="h-4 w-4" />
                    View Source
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
