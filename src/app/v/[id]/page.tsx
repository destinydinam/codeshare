"use client";

// File viewing page for CodeShare
// Displays file content with syntax highlighting and access control

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { CodeViewer } from "@/components/code-viewer";
import { AccessCodeInput } from "@/components/access-code-input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowLeft, File, AlertCircle, Eye } from "lucide-react";

type FileData = {
  id: string;
  filename: string;
  size: number;
  mimeType: string;
  content: string;
  language: string;
  isPrivate: boolean;
  downloadCount: number;
  createdAt: string;
};

export default function FileViewPage() {
  const params = useParams();
  const router = useRouter();
  const fileId = params.id as string;

  const [file, setFile] = useState<FileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAccessForm, setShowAccessForm] = useState(false);

  // Fetch file data
  const fetchFile = useCallback(
    async (code?: string) => {
      try {
        setLoading(true);
        setError(null);

        const url = new URL(`/api/files/${fileId}`, window.location.origin);
        if (code) {
          url.searchParams.set("accessCode", code);
        }

        const response = await fetch(url.toString());
        const data = await response.json();

        if (response.ok) {
          setFile(data);
          setShowAccessForm(false);
        } else if (response.status === 401) {
          // File is private, show access form
          setShowAccessForm(true);
          setError("This file requires an access code");
        } else {
          setError(data.error || "Failed to load file");
        }
      } catch {
        setError("Failed to load file");
      } finally {
        setLoading(false);
      }
    },
    [fileId]
  );

  // Handle access code submission
  const handleAccessGranted = (code: string) => {
    fetchFile(code);
  };

  // Handle file deletion
  const handleFileDeleted = () => {
    router.push("/");
  };

  // Initial load
  useEffect(() => {
    if (fileId) {
      fetchFile();
    }
  }, [fileId, fetchFile]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading file...</p>
        </div>
      </div>
    );
  }

  if (error && !showAccessForm) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md mx-auto">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-900">
              <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
            </div>
            <CardTitle>Error</CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push("/")} className="w-full">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (showAccessForm) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <AccessCodeInput
          onAccessGranted={handleAccessGranted}
          isLoading={loading}
        />
      </div>
    );
  }

  if (!file) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md mx-auto">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
              <File className="h-6 w-6 text-muted-foreground" />
            </div>
            <CardTitle>File Not Found</CardTitle>
            <CardDescription>
              The file you&apos;re looking for doesn&apos;t exist or has been
              deleted.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push("/")} className="w-full">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => router.push("/")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
            <div className="flex items-center gap-2">
              {file.isPrivate && (
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Eye className="h-4 w-4" />
                  Private
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* File Content */}
      <div className="container mx-auto px-4 py-8">
        <CodeViewer file={file} onDelete={handleFileDeleted} />
      </div>
    </div>
  );
}
