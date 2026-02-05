import { NextResponse } from "next/server";
import { getImage } from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idString } = await params;
    const id = parseInt(idString);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: "Invalid image ID" },
        { status: 400 }
      );
    }

    const imageData = await getImage(id);

    if (!imageData) {
      return NextResponse.json(
        { error: "Image not found" },
        { status: 404 }
      );
    }

    // Convert buffer to base64 for JSON response
    const base64 = imageData.buffer.toString('base64');
    const ext = imageData.name.split('.').pop()?.toLowerCase();
    
    // Determine MIME type
    let mimeType = 'application/octet-stream';
    if (ext === 'png') mimeType = 'image/png';
    else if (ext === 'jpg' || ext === 'jpeg') mimeType = 'image/jpeg';
    else if (ext === 'gif') mimeType = 'image/gif';
    else if (ext === 'webp') mimeType = 'image/webp';
    else if (ext === 'pdf') mimeType = 'application/pdf';

    return NextResponse.json({
      success: true,
      name: imageData.name,
      dataUrl: `data:${mimeType};base64,${base64}`,
      mimeType,
      createdAt: imageData.createdAt,
    });
  } catch (error) {
    console.error("Failed to fetch image:", error);
    return NextResponse.json(
      { error: "Failed to fetch image" },
      { status: 500 }
    );
  }
}
