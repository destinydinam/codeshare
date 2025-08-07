"use client";

// Code viewer component for CodeShare
// Displays file content with syntax highlighting

import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Copy,
  Download,
  Trash2,
  Eye,
  File,
  Calendar,
  Terminal,
} from "lucide-react";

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

interface CodeViewerProps {
  file: FileData;
  onDelete?: () => void;
}

export function CodeViewer({ file, onDelete }: CodeViewerProps) {
  const [copied, setCopied] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [downloadPath, setDownloadPath] = useState("");
  const [curlCopied, setCurlCopied] = useState(false);

  // Format file size
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  // Format date
  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleString();
  };

  // Copy code to clipboard
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(file.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy to clipboard:", error);
    }
  };

  // Download file
  const downloadFile = () => {
    const blob = new Blob([file.content], { type: file.mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Generate curl command
  const generateCurlCommand = (path?: string): string => {
    const baseUrl = window.location.origin;
    const outputPath = path
      ? ` -o "${path}/${file.filename}"`
      : ` -o "${file.filename}"`;

    if (file.isPrivate) {
      return `curl -X POST "${baseUrl}/api/files/${file.id}/download" -F "accessCode=YOUR_ACCESS_CODE"${outputPath}`;
    } else {
      return `curl -X GET "${baseUrl}/api/files/${file.id}/download"${outputPath}`;
    }
  };

  // Copy curl command to clipboard
  const copyCurlCommand = async () => {
    try {
      const curlCommand = generateCurlCommand(downloadPath);
      await navigator.clipboard.writeText(curlCommand);
      setCurlCopied(true);
      setTimeout(() => setCurlCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy curl command:", error);
    }
  };

  // Delete file
  const handleDelete = async () => {
    if (!onDelete) return;

    setIsDeleting(true);
    try {
      const formData = new FormData();
      // Note: In a real app, you'd need to pass the access code if it's a private file

      const response = await fetch(`/api/files/${file.id}`, {
        method: "DELETE",
        body: formData,
      });

      if (response.ok) {
        onDelete();
      } else {
        console.error("Failed to delete file");
      }
    } catch (error) {
      console.error("Error deleting file:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2">
              <File className="h-5 w-5" />
              {file.filename}
            </CardTitle>
            <CardDescription>
              {formatFileSize(file.size)} • {file.downloadCount} download
              {file.downloadCount !== 1 ? "s" : ""}
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            {file.isPrivate && (
              <Badge variant="secondary">
                <Eye className="h-3 w-3 mr-1" />
                Private
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* File metadata */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Language:</span>
            <br />
            <span className="font-medium capitalize">{file.language}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Type:</span>
            <br />
            <span className="font-medium">{file.mimeType}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Created:</span>
            <br />
            <span className="font-medium">{formatDate(file.createdAt)}</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <Button
            onClick={copyToClipboard}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <Copy className="h-4 w-4" />
            {copied ? "Copied!" : "Copy Code"}
          </Button>

          <Button
            onClick={downloadFile}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            Download
          </Button>

          {onDelete && (
            <Button
              onClick={handleDelete}
              variant="outline"
              size="sm"
              className="flex items-center gap-2 text-red-600 hover:text-red-700"
              disabled={isDeleting}
            >
              <Trash2 className="h-4 w-4" />
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          )}
        </div>

        {/* Curl download command */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Download with curl:</span>
          </div>
          <div className="flex items-center gap-2">
            <Input
              placeholder="Download path (optional, e.g., /path/to/folder)"
              value={downloadPath}
              onChange={(e) => setDownloadPath(e.target.value)}
              className="flex-1"
            />
            <Button
              onClick={copyCurlCommand}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Copy className="h-4 w-4" />
              {curlCopied ? "Copied!" : "Copy"}
            </Button>
          </div>
          <div className="bg-muted p-3 rounded-lg">
            <code className="text-xs break-all">
              {generateCurlCommand(downloadPath)}
            </code>
          </div>
          <p className="text-xs text-muted-foreground">
            {file.isPrivate
              ? "Replace YOUR_ACCESS_CODE with the actual access code"
              : "Copy and paste this command in your terminal to download the file"}
          </p>
        </div>

        {/* Code display */}
        <div className="relative">
          <div className="absolute top-2 right-2 z-10">
            <Badge variant="secondary" className="text-xs">
              {file.language}
            </Badge>
          </div>

          <div className="rounded-lg overflow-hidden border">
            <SyntaxHighlighter
              language={file.language}
              style={oneDark}
              customStyle={{
                margin: 0,
                padding: "1rem",
                fontSize: "0.875rem",
                lineHeight: "1.5",
              }}
              showLineNumbers
              wrapLines
            >
              {file.content}
            </SyntaxHighlighter>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
