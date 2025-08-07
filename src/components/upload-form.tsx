"use client";

// Upload form component for CodeShare
// Handles file uploads and direct content uploads

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Upload, File, Code, Copy, Check } from "lucide-react";

type UploadMode = "file" | "content";

export function UploadForm() {
  const [uploadMode, setUploadMode] = useState<UploadMode>("file");
  const [file, setFile] = useState<File | null>(null);
  const [content, setContent] = useState("");
  const [filename, setFilename] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState<{
    success: boolean;
    fileId?: string;
    url?: string;
    error?: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);

  // Handle file selection
  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setFilename(selectedFile.name);
  };

  // Handle drag and drop
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  // Handle file input change
  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    setUploadResult(null);

    try {
      const formData = new FormData();

      if (uploadMode === "file" && file) {
        formData.append("file", file);
      } else if (uploadMode === "content" && content) {
        formData.append("content", content);
        formData.append("filename", filename);
      }

      // Only send accessCode if it's provided (makes file private)
      if (accessCode) {
        formData.append("accessCode", accessCode);
      }

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        setUploadResult({
          success: true,
          fileId: result.fileId,
          url: result.url,
        });
      } else {
        setUploadResult({
          success: false,
          error: result.error,
        });
      }
    } catch (error) {
      setUploadResult({
        success: false,
        error: "Upload failed. Please try again.",
      });
    } finally {
      setIsUploading(false);
    }
  };

  // Copy URL to clipboard
  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      // You could add a toast notification here
    } catch (error) {
      console.error("Failed to copy to clipboard:", error);
    }
  };

  // Reset form
  const resetForm = () => {
    setFile(null);
    setContent("");
    setFilename("");
    setAccessCode("");
    setUploadResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Share Your Code
        </CardTitle>
        <CardDescription>
          Upload a file or paste your code directly. Files are stored
          permanently.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Upload Mode Toggle */}
          <div className="flex gap-4">
            <Button
              type="button"
              variant={uploadMode === "file" ? "default" : "outline"}
              onClick={() => setUploadMode("file")}
              className="flex items-center gap-2"
            >
              <File className="h-4 w-4" />
              Upload File
            </Button>
            <Button
              type="button"
              variant={uploadMode === "content" ? "default" : "outline"}
              onClick={() => setUploadMode("content")}
              className="flex items-center gap-2"
            >
              <Code className="h-4 w-4" />
              Paste Code
            </Button>
          </div>

          {/* File Upload */}
          {uploadMode === "file" && (
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragActive
                  ? "border-primary bg-primary/5"
                  : "border-muted-foreground/25"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileInputChange}
                className="hidden"
                accept=".txt,.js,.ts,.jsx,.tsx,.py,.java,.c,.cpp,.cs,.go,.rs,.php,.rb,.swift,.kt,.scala,.html,.css,.xml,.json,.yaml,.yml,.toml,.ini,.sh,.bash,.sql,.r,.m,.lua,.pl,.hs,.erl,.ex,.clj,.fs,.dart,.asm,.md,.log"
              />

              {file ? (
                <div className="space-y-2">
                  <File className="h-8 w-8 mx-auto text-primary" />
                  <p className="font-medium">{file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Choose Different File
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Upload className="h-8 w-8 mx-auto text-muted-foreground" />
                  <p className="font-medium">
                    Drop your file here or click to browse
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Supports text files, code files, and documentation (max 5MB)
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Browse Files
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Content Upload */}
          {uploadMode === "content" && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="filename">Filename</Label>
                <Input
                  id="filename"
                  value={filename}
                  onChange={(e) => setFilename(e.target.value)}
                  placeholder="example.js"
                  required
                />
              </div>
              <div>
                <Label htmlFor="content">Code Content</Label>
                <Textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Paste your code here..."
                  rows={10}
                  required
                />
              </div>
            </div>
          )}

          {/* Privacy Settings */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="accessCode">Access Code (Optional)</Label>
              <p className="text-sm text-muted-foreground mb-2">
                Add an access code to make this file private. Anyone with the
                code can view the file.
              </p>
              <Input
                id="accessCode"
                type="text"
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                placeholder="Leave empty for public file"
              />
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isUploading || (!file && !content)}
            className="w-full"
          >
            {isUploading ? "Uploading..." : "Upload File"}
          </Button>
        </form>

        {/* Upload Result */}
        {uploadResult && (
          <div
            className={`mt-6 p-4 rounded-lg ${
              uploadResult.success
                ? "bg-green-50 border border-green-200 dark:bg-green-950 dark:border-green-800"
                : "bg-red-50 border border-red-200 dark:bg-red-950 dark:border-red-800"
            }`}
          >
            {uploadResult.success ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-green-700 dark:text-green-300">
                  <Check className="h-4 w-4" />
                  <span className="font-medium">Upload successful!</span>
                </div>
                <div className="space-y-2">
                  <p className="text-sm">
                    <strong>File ID:</strong> {uploadResult.fileId}
                  </p>
                  <div className="flex items-center gap-2">
                    <Input
                      value={uploadResult.url || ""}
                      readOnly
                      className="text-sm"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(uploadResult.url || "")}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={resetForm}
                >
                  Upload Another File
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-red-700 dark:text-red-300">
                <span className="font-medium">Upload failed:</span>
                <span>{uploadResult.error}</span>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
