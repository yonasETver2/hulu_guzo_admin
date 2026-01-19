import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo";

export async function POST(req: Request) {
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

  try {
    await query("CALL add_transport_provider(?,?, ?, ?, ?, ?, ?, ?,?,?)", [
      transporterID,
      transporterName,
      transporterNameAmh,
      transporterPhone, // <-- matches 4th param now
      imageBuffer,
      imageName,
      imageType,
      imageSize,
      latitude,
      longitude,
    ]);



    return NextResponse.json({
      success: true,
      message: "Transport provider registered",
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message });
  }
}
