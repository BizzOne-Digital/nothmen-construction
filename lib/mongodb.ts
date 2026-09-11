import mongoose from "mongoose";

declare global {
  var __mongooseConn: {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  } | undefined;
}

const cached = global.__mongooseConn ?? { conn: null, promise: null };
global.__mongooseConn = cached;

/**
 * Lazily connects to MongoDB on demand. Never called at module load / build
 * time — only invoked inside request handlers / server actions that are
 * marked `export const dynamic = "force-dynamic"`. This means the build can
 * succeed even when no MongoDB connection is available (e.g. in a sandbox).
 */
export async function connectToDatabase(): Promise<typeof mongoose | null> {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.warn(
      "[mongodb] MONGODB_URI is not set. Database features are disabled."
    );
    return null;
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
      })
      .then((m) => m);
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    console.error("[mongodb] Failed to connect:", err);
    return null;
  }

  return cached.conn;
}
