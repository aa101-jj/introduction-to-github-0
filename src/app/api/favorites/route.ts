import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { connectDB } from "../../lib/mongodb";
import User from "../../models/User";

export async function POST(request: Request) {
  try {
    const session = await getServerSession();
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { mediaId } = await request.json();
    await connectDB();

    const user = await User.findOne({ email: session.user.email });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    const isFavorite = user.favorites.includes(mediaId);

    if (isFavorite) {
      user.favorites = user.favorites.filter((id: any) => id.toString() !== mediaId);
    } else {
      user.favorites.push(mediaId);
    }

    await user.save();

    return NextResponse.json({ 
      isFavorite: !isFavorite, 
      message: isFavorite ? "Removed from favorites" : "Added to favorites" 
    });
  } catch (error) {
    return NextResponse.json({ error: "Operation failed" }, { status: 500 });
  }
}

export async function GET(request: Request) {
    try {
      const { searchParams } = new URL(request.url);
      const mediaId = searchParams.get("mediaId");
      const session = await getServerSession();
  
      if (!session || !session.user?.email || !mediaId) return NextResponse.json({ isFavorite: false });
  
      await connectDB();
      const user = await User.findOne({ email: session.user.email });
      const isFavorite = user?.favorites.includes(mediaId) || false;
  
      return NextResponse.json({ isFavorite });
    } catch (error) {
      return NextResponse.json({ isFavorite: false });
    }
  }
