"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

interface SelectedFile {
  id: string;
  file: File;
  name: string;
  size: string;
  type: string;
}

interface UploadedFile {
  id: number;
  name: string;
  type: string;
  size: number;
}

export default function DocumentUploadSection() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<SelectedFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const newFile: SelectedFile = {
          id: Math.random().toString(36).substr(2, 9),
          file,
          name: file.name,
          size: formatFileSize(file.size),
          type: getFileType(file.type),
        };
        setSelectedFiles((prev) => [...prev, newFile]);
      });
    }
    // Reset input to allow selecting the same file again
    event.target.value = "";
  };

  const removeFile = (id: string) => {
    setSelectedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  const getFileType = (mimeType: string): string => {
    if (mimeType.includes("image")) return "Imagine";
    if (mimeType.includes("pdf")) return "PDF";
    if (mimeType.includes("word")) return "Document";
    if (mimeType.includes("document")) return "Document";
    return "Fișier";
  };

  const handleProcessing = async () => {
    if (selectedFiles.length === 0) return;

    setUploading(true);
    setUploadError(null);

    try {
      // Create FormData and append all files
      const formData = new FormData();
      selectedFiles.forEach((f) => {
        formData.append("files", f.file);
      });

      // Upload to API
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Upload failed");
      }

      const data = await response.json();
      const uploadedFiles: UploadedFile[] = data.files;

      // Store uploaded files info in sessionStorage for processing page
      sessionStorage.setItem("uploadedFiles", JSON.stringify(uploadedFiles));

      // Redirect to processing page
      router.push("/preluare/procesare");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Upload failed";
      setUploadError(errorMessage);
      console.error("Upload error:", error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg mb-8 border-2 border-dashed border-gray-300 hover:border-emerald-500 transition-all">
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileChange}
        className="hidden"
        accept="image/*,.pdf,.doc,.docx"
        multiple
      />

      {/* Upload Area - resized based on files presence */}
      <div className={`p-${selectedFiles.length > 0 ? "6" : "12"} text-center`}>
        <div
          className={`${
            selectedFiles.length > 0 ? "w-16 h-16" : "w-24 h-24"
          } bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-${selectedFiles.length > 0 ? "3" : "6"}`}
        >
          <span className={`text-${selectedFiles.length > 0 ? "3xl" : "5xl"}`}>
            📸
          </span>
        </div>
        <h2
          className={`font-bold text-gray-900 mb-${selectedFiles.length > 0 ? "2" : "3"} ${
            selectedFiles.length > 0 ? "text-lg" : "text-2xl"
          }`}
        >
          Scanează sau Încarcă Document
        </h2>
        {selectedFiles.length === 0 && (
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            Trage și plasează un fișier aici sau apasă pentru a selecta.
            Aplicația va detecta automat tipul de document și va extrage datele
            importante.
          </p>
        )}
        {uploadError && (
          <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {uploadError}
          </div>
        )}
        <div className="flex gap-3 justify-center flex-wrap">
          <button
            onClick={handleButtonClick}
            style={{ cursor: "pointer" }}
            className={`bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition shadow-lg hover:shadow-xl ${
              selectedFiles.length > 0 ? "py-2 px-6 text-sm" : "py-4 px-8"
            }`}
          >
            {selectedFiles.length > 0
              ? "+ Adaugă mai multe fișiere"
              : "Selectează Fișier"}
          </button>
          {selectedFiles.length > 0 && (
            <button
              onClick={handleProcessing}
              disabled={uploading}
              className={`${
                uploading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-500 hover:bg-blue-600"
              } text-white font-bold py-2 px-6 rounded-xl transition shadow-lg hover:shadow-xl flex items-center gap-2`}
            >
              {uploading ? "Se încarcă..." : "Pasul 2: Procesare"}
              <span>{uploading ? "⏳" : "→"}</span>
            </button>
          )}
        </div>
      </div>

      {/* Selected Files List */}
      {selectedFiles.length > 0 && (
        <div className="border-t border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">
            Fișiere selectate ({selectedFiles.length})
          </h3>
          <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
            {selectedFiles.map((selectedFile) => (
              <div
                key={selectedFile.id}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-emerald-300 transition"
              >
                <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center flex-shrink-0">
                  <span className="text-lg">📄</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate">
                    {selectedFile.name}
                  </p>
                  <p className="text-xs text-gray-600">
                    {selectedFile.type} • {selectedFile.size}
                  </p>
                </div>
                <button
                  onClick={() => removeFile(selectedFile.id)}
                  className="text-red-500 hover:text-red-700 font-semibold transition flex-shrink-0"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
