"use client";

// Access code input component for CodeShare
// Handles access code verification for private files

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Lock, Eye, AlertCircle } from "lucide-react";

interface AccessCodeInputProps {
  onAccessGranted: (accessCode: string) => void;
  isLoading?: boolean;
}

export function AccessCodeInput({
  onAccessGranted,
  isLoading = false,
}: AccessCodeInputProps) {
  const [accessCode, setAccessCode] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!accessCode.trim()) {
      setError("Access code is required");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      // In a real implementation, you would verify the access code here
      // For now, we'll just call the callback
      onAccessGranted(accessCode);
    } catch (error) {
      setError("Invalid access code. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <Lock className="h-6 w-6 text-primary" />
        </div>
        <CardTitle>Private File</CardTitle>
        <CardDescription>
          This file is protected with an access code. Please enter the code to
          view the content.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="accessCode">Access Code</Label>
            <Input
              id="accessCode"
              type="text"
              value={accessCode}
              onChange={(e) => {
                setAccessCode(e.target.value);
                if (error) setError("");
              }}
              placeholder="Enter access code"
              required
              disabled={isLoading || isSubmitting}
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
              <AlertCircle className="h-4 w-4" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading || isSubmitting}
          >
            {isSubmitting ? "Verifying..." : "Access File"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
