// Home page for CodeShare
// Features upload form and application description

import { UploadForm } from "@/components/upload-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Upload, Shield, Clock, Code, File, Info } from "lucide-react";
import Link from "next/link";

export default function Home() {
  // Get the app URL from environment or use current origin as fallback
  const appUrl =
    process.env.NEXT_PUBLIC_APP_URL ||
    (typeof window !== "undefined"
      ? window.location.origin
      : "http://localhost:3000");

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold">CodeShare</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-16 pb-4">
        <div className="text-center space-y-6 mb-16">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Share Code
            <span className="text-primary"> Instantly</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Upload files or paste code directly. Share with anyone via a simple
            link. Files are stored permanently.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/about">
              <Button
                size="lg"
                className="flex items-center gap-2 cursor-pointer"
              >
                <Info className="h-4 w-4" />
                About
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Usage Examples */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Usage Examples</h2>
          <p className="text-muted-foreground">
            See how easy it is to share code with CodeShare.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <File className="h-5 w-5" />
                File Upload
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Upload any text file or code file up to 5MB:
              </p>
              <div className="bg-muted p-4 rounded-lg">
                <code className="text-sm">
                  curl -X POST {appUrl}/api/upload \<br />
                  &nbsp;&nbsp;-F &quot;file=@example.js&quot;
                </code>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" />
                Direct Content
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Paste code directly without creating a file:
              </p>
              <div className="bg-muted p-4 rounded-lg">
                <code className="text-sm">
                  curl -X POST {appUrl}/api/upload \<br />
                  &nbsp;&nbsp;-F &quot;content=console.log(&apos;Hello
                  World&apos;)&quot; \<br />
                  &nbsp;&nbsp;-F &quot;filename=hello.js&quot; \<br />
                  &nbsp;&nbsp;-F &quot;accessCode=secret123&quot;
                </code>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Upload Form */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Try it on the web</h2>
          <p className="text-muted-foreground">
            Upload any text file or code file up to 5MB.
          </p>
        </div>

        <UploadForm />
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">CodeShare</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Simple, secure, and fast code sharing for developers and teams.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Upload className="h-5 w-5 text-primary" />
                <CardTitle>Easy Upload</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Drag and drop files or paste code directly. Support for all
                major programming languages.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <CardTitle>Secure Sharing</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Private files with access codes. All files are stored
                permanently.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <CardTitle>Always Available</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Files are stored permanently. No expiration, no cleanup
                required.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code className="h-6 w-6 text-primary" />
              <span className="font-semibold">CodeShare</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>© {new Date().getFullYear()} CodeShare</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
