"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UploadCloud, FileAudio, X, Music, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const MAX_FILE_SIZE = 150 * 1024 * 1024; // 150MB

export default function NewUploadPage() {
  const router = useRouter();
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [file, setFile] = React.useState<File | null>(null);
  const [dragActive, setDragActive] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [title, setTitle] = React.useState("");
  const [surah, setSurah] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [isUploading, setIsUploading] = React.useState(false);
  const [uploadProgress, setUploadProgress] = React.useState(0);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const validateFile = (selectedFile: File) => {
    setError(null);
    const validTypes = ["audio/mpeg", "audio/wav", "audio/x-m4a", "audio/mp4", "audio/m4a"];
    const fileExtension = selectedFile.name.split('.').pop()?.toLowerCase();
    
    // Fallback checking extension if mime type is empty/unreliable
    const isValidExtension = ["mp3", "wav", "m4a"].includes(fileExtension || "");

    if (!validTypes.includes(selectedFile.type) && !isValidExtension) {
      setError("Please upload an MP3, WAV, or M4A file.");
      return false;
    }
    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("File is too large. Maximum size is 150MB.");
      return false;
    }
    return true;
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const selectedFile = e.dataTransfer.files[0];
      if (validateFile(selectedFile)) {
        setFile(selectedFile);
        if (!title) {
          setTitle(selectedFile.name.replace(/\.[^/.]+$/, ""));
        }
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (validateFile(selectedFile)) {
        setFile(selectedFile);
        if (!title) {
          setTitle(selectedFile.name.replace(/\.[^/.]+$/, ""));
        }
      }
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  const clearFile = () => {
    setFile(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title) {
      setError("Please provide a file and a title.");
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval);
          return prev;
        }
        return prev + 5;
      });
    }, 200);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("title", title);
      formData.append("surah", surah);
      formData.append("notes", notes);

      const res = await fetch("/api/recordings/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Upload failed");
      }

      setUploadProgress(100);
      clearInterval(interval);
      
      // Delay redirect to show 100% completion state
      setTimeout(() => {
        router.push("/my-account/recordings");
      }, 500);

    } catch (err: any) {
      setError(err.message || "An error occurred during upload.");
      setIsUploading(false);
      clearInterval(interval);
    }
  };

  return (
    <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="mb-6 border-b border-border/50 pb-4">
        <h1 className="text-2xl font-bold text-foreground">Upload Recording</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Upload your raw audio file for processing. We support MP3, WAV, and M4A.
        </p>
      </div>

      <form onSubmit={handleUpload} className="space-y-6">
        
        {/* Drag and Drop Zone */}
        {!file ? (
          <div
            className={cn(
              "border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center transition-all duration-200",
              dragActive ? "border-primary bg-primary/5" : "border-border/80 bg-surface/50 hover:border-primary/50",
              error ? "border-destructive bg-destructive/5" : ""
            )}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary">
              <UploadCloud className="w-8 h-8" />
            </div>
            <h3 className="font-semibold text-lg text-foreground">Drag & drop your file here</h3>
            <p className="text-sm text-muted-foreground mt-1 mb-6">or click to browse from your device</p>
            
            <input
              ref={fileInputRef}
              type="file"
              accept=".mp3,.wav,.m4a,audio/mpeg,audio/wav,audio/x-m4a,audio/mp4"
              className="hidden"
              onChange={handleChange}
            />
            <Button type="button" onClick={onButtonClick} variant="outline" className="rounded-xl border-primary/20 hover:border-primary/50">
              Browse Files
            </Button>
            <p className="text-xs text-muted-foreground mt-4">Max size: 150MB</p>
          </div>
        ) : (
          <Card className="glass-card shadow-subtle border-primary/30 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 bg-primary h-full" />
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Music className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate text-foreground">{file.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
              </div>
              {!isUploading && (
                <Button type="button" variant="ghost" size="icon" onClick={clearFile} className="text-muted-foreground hover:text-destructive rounded-full">
                  <X className="w-4 h-4" />
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-destructive/10 text-destructive flex items-center gap-3 text-sm font-medium border border-destructive/20">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form Details */}
        <div className="space-y-4 bg-surface rounded-2xl p-6 border border-border/80 shadow-subtle">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-foreground font-semibold">Recording Title <span className="text-destructive">*</span></Label>
            <Input 
              id="title" 
              placeholder="e.g. Surah Ar-Rahman Rehearsal" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-surface-secondary/50 border-border"
              required
              disabled={isUploading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="surah" className="text-foreground font-semibold">Surah Name (Optional)</Label>
            <Input 
              id="surah" 
              placeholder="e.g. Ar-Rahman" 
              value={surah}
              onChange={(e) => setSurah(e.target.value)}
              className="bg-surface-secondary/50 border-border"
              disabled={isUploading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-foreground font-semibold">Additional Notes for Engineer (Optional)</Label>
            <textarea 
              id="notes" 
              placeholder="e.g. Please reduce the background noise from the fan." 
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full flex min-h-[100px] rounded-xl border border-border bg-surface-secondary/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isUploading}
            />
          </div>
        </div>

        {/* Upload Progress and Submit Action */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="flex-1 w-full">
            {isUploading && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-primary">
                  <span>Uploading & Encrypting...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="h-2 w-full bg-surface-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-300 ease-out" 
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
          
          <Button 
            type="submit" 
            disabled={!file || !title || isUploading} 
            className="w-full sm:w-auto px-8 rounded-xl shadow-md gap-2"
          >
            {isUploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <UploadCloud className="w-4 h-4" />
                <span>Upload Audio</span>
              </>
            )}
          </Button>
        </div>

      </form>
    </div>
  );
}
