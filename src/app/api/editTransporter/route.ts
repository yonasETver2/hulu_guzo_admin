import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo";

export async function POST(req: Request) {
  const formData = await req.formData();

  // Ensure transporterID is an integer
  const transporterIDRaw = formData.get("transporterID");
  const transporterID = transporterIDRaw
    ? parseInt(transporterIDRaw as string, 10)
    : null;

  if (!transporterID || isNaN(transporterID)) {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid transporter ID",
      },
      { status: 400 },
    );
  }

  const transporterName = formData.get("transporterName") as string;
  const transporterNameAmh = formData.get("transporterNameAmh") as string;
  const transporterPhone = formData.get("transporterPhone") as string;
  const latitude = parseFloat(formData.get("latitude") as string);
  const longitude = parseFloat(formData.get("longitude") as string);

  const imageFile = formData.get("image") as File;
  if (!imageFile) {
    return NextResponse.json(
      { success: false, error: "Image is required" },
      { status: 400 },
    );
  }

  const imageBuffer = Buffer.from(await imageFile.arrayBuffer());
  const imageName = imageFile.name;
  const imageType = imageFile.type;
  const imageSize = imageFile.size;

  try {
    console.log(
      "Updating transporter:",
      transporterID,
      transporterName,
      latitude,
      longitude,
    );

    // ✅ Postgres/Neon version
    await query(
      `SELECT * FROM s update_transport_provider(
        $1::int, $2::text, $3::text, $4::text,
        $5::bytea, $6::text, $7::text, $8::int,
        $9::float8, $10::float8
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
      message: "Transport provider updated",
    });
  } catch (err: any) {
    console.error("Error updating provider:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Server error" },
      { status: 500 },
    );
  }
}
