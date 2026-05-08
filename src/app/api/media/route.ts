import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "../../lib/mongodb";
import Media from "../../models/Media";
import { v2 as cloudinary } from "cloudinary";

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Force dynamic rendering to prevent stale data or 404s due to static generation issues
export const dynamic = "force-dynamic";

// GET: Fetch all media documents or a specific one by ID
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    // Check for "id" in query params (e.g., /api/media?id=...)
    const id = request.nextUrl.searchParams.get("id");
    
    if (id) {
      const media = await Media.findById(id);
      if (!media) {
        return NextResponse.json({ error: "المحتوى غير موجود" }, { status: 404 });
      }
      return NextResponse.json(media);
    }

    // Default: Fetch all media, sorted by newest
    const mediaList = await Media.find().sort({ createdAt: -1 });
    return NextResponse.json(mediaList);
  } catch (error) {
    console.error("GET Error:", error);
    return NextResponse.json(
      { error: "فشل في جلب البيانات من قاعدة البيانات" },
      { status: 500 }
    );
  }
}

// Helper: Upload file to Cloudinary with PDF/Video/Image support
async function uploadToCloudinary(file: File, folder: string): Promise<string> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: `fante/${folder}`,
        resource_type: "auto", // Crucial: "auto" detects if it's image, video, or raw (like PDF)
        access_mode: "public",
      },
      (error, result) => {
        if (error) {
          console.error(`Cloudinary Error for ${file.name}:`, error);
          reject(error);
        } else {
          resolve(result!.secure_url);
        }
      }
    );
    uploadStream.end(buffer);
  });
}

// POST: Add new media (Anime, Manga, or Manhwa)
export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const formData = await request.formData();

    // Basic Fields
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const type = formData.get("type") as string;
    const number = formData.get("number") as string;
    const year = formData.get("year") as string;
    const author = formData.get("author") as string;
    
    // File Fields
    const thumbnailFile = formData.get("thumbnail") as File | null;
    const mediaFile = formData.get("media") as File | null; // Used for Video (Anime) or PDF (Manga)
    const imagesFiles = formData.getAll("images") as File[]; // Multiple pages for Manga/Manhwa

    let thumbnailUrl = "";
    let mediaUrl = "";
    let images: string[] = [];

    // 1. Upload Thumbnail
    if (thumbnailFile && thumbnailFile.size > 0) {
      thumbnailUrl = await uploadToCloudinary(thumbnailFile, "thumbnails");
    }

    // 2. Upload Media File (Video or PDF)
    if (mediaFile && mediaFile.size > 0) {
      console.log(`Uploading media file: ${mediaFile.name} (${mediaFile.type})`);
      mediaUrl = await uploadToCloudinary(mediaFile, "media");
    }

    // 3. Upload Multiple Images (For Chapter/Manga pages)
    if (imagesFiles && imagesFiles.length > 0) {
      console.log(`Processing ${imagesFiles.length} images for ${title}`);
      for (const file of imagesFiles) {
        if (file && file.size > 0) {
          try {
            const url = await uploadToCloudinary(file, "content");
            images.push(url);
          } catch (err) {
            console.error(`Failed to upload image ${file.name}:`, err);
          }
        }
      }
    }

    // Create and save the new document
    const newMedia = new Media({
      title,
      description,
      type,
      number: Number(number) || 0,
      year: year ? Number(year) : undefined,
      author,
      thumbnailUrl,
      mediaUrl,
      images,
    });

    await newMedia.save();
    console.log(`Successfully saved Media: ${newMedia._id}`);

    return NextResponse.json(
      { message: "تمت إضافة الميديا بنجاح!", media: newMedia },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("API Error (POST):", error);
    return NextResponse.json(
      { error: "حدث خطأ أثناء حفظ البيانات", details: error.message },
      { status: 500 }
    );
  }
}

// DELETE: Remove media by ID
export async function DELETE(request: NextRequest) {
  try {
    const id = request.nextUrl.searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "معرف الميديا (ID) مطلوب" }, { status: 400 });
    }

    await connectDB();
    const deletedMedia = await Media.findByIdAndDelete(id);

    if (!deletedMedia) {
      return NextResponse.json({ error: "الميديا غير موجودة" }, { status: 404 });
    }

    return NextResponse.json({ message: "تم حذف الميديا بنجاح" });
  } catch (error) {
    console.error("DELETE Error:", error);
    return NextResponse.json({ error: "فشل في عملية الحذف" }, { status: 500 });
  }
}
