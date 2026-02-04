import { NextResponse } from "next/server";
import connectToDatabase from "@/database/mongoose";

export async function GET() {
  try {
    const mongoose = await connectToDatabase();

    return NextResponse.json({
      success: true,
      message: "Database connected successfully!",
      connectionState: {
        readyState: mongoose.connection.readyState,
        host: mongoose.connection.host,
        name: mongoose.connection.name,
      },
      // readyState: 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
      readyStateDescription:
        mongoose.connection.readyState === 0
          ? "disconnected"
          : mongoose.connection.readyState === 1
            ? "connected"
            : mongoose.connection.readyState === 2
              ? "connecting"
              : "disconnecting",
    });
  } catch (error) {
    console.error("Database connection error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to connect to database",
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}
