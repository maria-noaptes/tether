import { NextResponse } from "next/server";
import { getAllImages, initializeDB } from "@/lib/db";

export async function GET() {
  try {
    // Initialize database
    await initializeDB();

    // Get all images
    const images = await getAllImages();

    return NextResponse.json({
      success: true,
      images: images,
    });
  } catch (error) {
    console.error("Failed to fetch images:", error);
    return NextResponse.json(
      { error: "Failed to fetch images" },
      { status: 500 }
    );
  }
}
