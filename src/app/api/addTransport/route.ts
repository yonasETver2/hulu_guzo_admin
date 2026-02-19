import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo"; // Neon query helper

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const transporterID = parseInt(formData.get("transporterID") as string, 10);
    const transporterName = formData.get("transporterName") as string;
    const transporterNameAmh = formData.get("transporterNameAmh") as string;
    const transporterPhone = formData.get("transporterPhone") as string;
    const latitude = parseFloat(formData.get("latitude") as string);
    const longitude = parseFloat(formData.get("longitude") as string);

    const imageFile = formData.get("image") as File;
    if (!imageFile) {
      return NextResponse.json({ success: false, error: "Image is required" });
    }

    const imageBuffer = Buffer.from(await imageFile.arrayBuffer());
    const imageName = imageFile.name;
    const imageType = imageFile.type;
    const imageSize = imageFile.size;

    // ✅ Neon/Postgres-style CALL with $1, $2, ...
    await query(
      `SELECT * FROM  add_transport_provider(
        $1::int,
        $2::text,
        $3::text,
        $4::text,
        $5::bytea,
        $6::text,
        $7::text,
        $8::bigint,
        $9::numeric,
        $10::numeric
      )`,
      [
        transporterID,
        transporterName,
        transporterNameAmh,
        transporterPhone,
        imageBuffer,
        imageName,
        imageType,
        imageSize,
        latitude,
        longitude,
      ],
    );

    return NextResponse.json({
      success: true,
      message: "Transport provider registered",
    });
  } catch (err: any) {
    console.error("addTransportProvider error:", err);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 },
    );
  }
}
