"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LightningIcon,
  DocumentIcon,
  LinkIcon,
} from "@/components/Icons";

interface UploadedFile {
  id: string;
  name: string;
  size: string;
  type: string;
}

export default function ProcessingPage() {
  const router = useRouter();
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [processingStage, setProcessingStage] = useState<
    "cleaning" | "ocr" | "classification" | "anchoring"
  >("cleaning");

  useEffect(() => {
    // Retrieve files from sessionStorage
    const storedFiles = sessionStorage.getItem("uploadedFiles");
    if (storedFiles) {
      setFiles(JSON.parse(storedFiles));
    } else {
      // If no files, redirect back
      router.push("/preluare");
    }

    // Simulate processing stages
    const stages: Array<"cleaning" | "ocr" | "classification" | "anchoring"> = [
      "cleaning",
      "ocr",
      "classification",
      "anchoring",
    ];
    let currentStage = 0;

    const interval = setInterval(() => {
      if (currentStage < stages.length) {
        setProcessingStage(stages[currentStage]);
        currentStage++;
      } else {
        clearInterval(interval);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [router]);

  const getStageProgress = (
    stage: "cleaning" | "ocr" | "classification" | "anchoring"
  ): number => {
    const stages: Array<"cleaning" | "ocr" | "classification" | "anchoring"> = [
      "cleaning",
      "ocr",
      "classification",
      "anchoring",
    ];
    const currentIndex = stages.indexOf(processingStage);
    const stageIndex = stages.indexOf(stage);

    if (stageIndex < currentIndex) return 100;
    if (stageIndex === currentIndex) return 50;
    return 0;
  };

  return (
    <div className="h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            ⚙️ Pasul 2: Procesare Documente
          </h1>
          <p className="text-gray-600">
            Curățare, OCR și clasificare automată a documentelor tale
          </p>
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        {/* Processing Overview */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Fișiere în curs de procesare
          </h2>

          {/* Files Summary */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8 rounded">
            <p className="text-sm font-semibold text-gray-900">
              Total fișiere: {files.length}
            </p>
            <p className="text-xs text-gray-600 mt-1">
              Progres: {Math.round(getStageProgress(processingStage) / 2)}% din
              procesare
            </p>
          </div>

          {/* Processing Stages */}
          <div className="space-y-6 mb-8">
            {/* Curățare Imagine */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                    getStageProgress("cleaning") === 100
                      ? "bg-emerald-500"
                      : getStageProgress("cleaning") > 0
                        ? "bg-blue-500"
                        : "bg-gray-300"
                  }`}
                >
                  {getStageProgress("cleaning") === 100 ? "✓" : "1"}
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  Curățare Imagine & Optimizare
                </h3>
              </div>
              <div className="ml-11">
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      getStageProgress("cleaning") === 100
                        ? "bg-emerald-500 w-full"
                        : getStageProgress("cleaning") > 0
                          ? "bg-blue-500 w-1/2"
                          : "w-0"
                    }`}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Document transformat în format profesional HD
                </p>
              </div>
            </div>

            {/* OCR & Extracție */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                    getStageProgress("ocr") === 100
                      ? "bg-emerald-500"
                      : getStageProgress("ocr") > 0
                        ? "bg-blue-500"
                        : "bg-gray-300"
                  }`}
                >
                  {getStageProgress("ocr") === 100 ? "✓" : "2"}
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  Extracție Date (OCR + AI)
                </h3>
              </div>
              <div className="ml-11">
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      getStageProgress("ocr") === 100
                        ? "bg-emerald-500 w-full"
                        : getStageProgress("ocr") > 0
                          ? "bg-blue-500 w-1/2"
                          : "w-0"
                    }`}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Identificare: Cine? Ce? Când? Sumă? Termen?
                </p>
              </div>
            </div>

            {/* Clasificare */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                    getStageProgress("classification") === 100
                      ? "bg-emerald-500"
                      : getStageProgress("classification") > 0
                        ? "bg-blue-500"
                        : "bg-gray-300"
                  }`}
                >
                  {getStageProgress("classification") === 100 ? "✓" : "3"}
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  Clasificare Tip Document
                </h3>
              </div>
              <div className="ml-11">
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      getStageProgress("classification") === 100
                        ? "bg-emerald-500 w-full"
                        : getStageProgress("classification") > 0
                          ? "bg-blue-500 w-1/2"
                          : "w-0"
                    }`}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Factură, Contract, Citație, Corespondenţă, etc.
                </p>
              </div>
            </div>

            {/* Ancorare */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                    getStageProgress("anchoring") === 100
                      ? "bg-emerald-500"
                      : getStageProgress("anchoring") > 0
                        ? "bg-blue-500"
                        : "bg-gray-300"
                  }`}
                >
                  {getStageProgress("anchoring") === 100 ? "✓" : "4"}
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  Ancorare Inteligentă (Linking)
                </h3>
              </div>
              <div className="ml-11">
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      getStageProgress("anchoring") === 100
                        ? "bg-emerald-500 w-full"
                        : getStageProgress("anchoring") > 0
                          ? "bg-blue-500 w-1/2"
                          : "w-0"
                    }`}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Conectare la dosare, persoane, și calendare relevante
                </p>
              </div>
            </div>
          </div>

          {/* Processed Files Preview */}
          {getStageProgress("anchoring") === 100 && (
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                ✓ Procesare Completă
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {files.map((file) => (
                  <div
                    key={file.id}
                    className="border-2 border-emerald-200 bg-emerald-50 rounded-lg p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-emerald-200 rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-lg">✓</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 truncate">
                          {file.name}
                        </p>
                        <p className="text-xs text-gray-600">
                          {file.type} • {file.size}
                        </p>
                        <p className="text-xs text-emerald-600 font-semibold mt-2">
                          Gata pentru ancorare
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => router.push("/preluare")}
                className="mt-6 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-xl transition shadow-lg hover:shadow-xl"
              >
                ✓ Finalizeaza & Înapoi la Preluare
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
