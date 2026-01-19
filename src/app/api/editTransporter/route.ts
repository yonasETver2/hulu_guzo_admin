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
    return NextResponse.json({
      success: false,
      error: "Invalid transporter ID",
    });
  }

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

  try {
    console.log(
      "Updating transporter:",
      transporterID,
      transporterName,
      latitude,
      longitude
    );

    await query("CALL update_transport_provider(?, ?, ?, ?, ?, ?, ?, ?, ?,?)", [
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
    ]);

    return NextResponse.json({
      success: true,
      message: "Transport provider updated",
    });
  } catch (err: any) {
    console.error("Error updating provider:", err);
    return NextResponse.json({ success: false, error: err.message });
  }
}
