import { NextRequest, NextResponse } from "next/server";
import { saveImage, initializeDB } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    // Initialize database
    await initializeDB();

    const formData = await request.formData();
    const files = formData.getAll("files") as File[];

    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: "No files provided" },
        { status: 400 }
      );
    }

    const allowedTypes = ["application/pdf", "image/png", "image/jpeg", "image/jpg"];
    const uploadedFiles = [];

    for (const file of files) {
      // Validate file type
      if (!allowedTypes.includes(file.type)) {
        return NextResponse.json(
          {
            error: `Invalid file type: ${file.type}. Only PDF, PNG, and JPG/JPEG are allowed.`,
          },
          { status: 400 }
        );
      }

      // Convert file to buffer
      const buffer = Buffer.from(await file.arrayBuffer());

      // Save to database
      const imageId = await saveImage(file.name, buffer);

      uploadedFiles.push({
        id: imageId,
        name: file.name,
        type: file.type,
        size: file.size,
      });
    }

    return NextResponse.json({
      success: true,
      files: uploadedFiles,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload files" },
      { status: 500 }
    );
  }
}
