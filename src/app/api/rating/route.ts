import { NextResponse } from "next/server";
import { connectDB } from "../../lib/mongodb";
import Media from "../../models/Media";

export async function POST(request: Request) {
  try {
    const { mediaId, rating } = await request.json();

    if (!mediaId || rating < 1 || rating > 5) {
      return NextResponse.json({ error: "Invalid data" }, { status: 400 });
    }

    await connectDB();
    const media = await Media.findById(mediaId);

    if (!media) {
      return NextResponse.json({ error: "Media not found" }, { status: 404 });
    }

    // Calculate new average
    const currentCount = media.rating.count;
    const currentAverage = media.rating.average;
    const newCount = currentCount + 1;
    const newAverage = ((currentAverage * currentCount) + rating) / newCount;

    media.rating.average = parseFloat(newAverage.toFixed(1));
    media.rating.count = newCount;

    await media.save();

    return NextResponse.json({ 
      average: media.rating.average, 
      count: media.rating.count 
    });
  } catch (error) {
    return NextResponse.json({ error: "Rating failed" }, { status: 500 });
  }
}
