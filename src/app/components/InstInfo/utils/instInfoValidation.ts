export function validateTransporter(input: {
  transporterName: string;
  transporterNameAmh: string;
  transporterPhone: string;
  imageFile: File | null;
  latitude: string;
  longitude: string;
  lang?: string;
}) {
  const { transporterName, transporterNameAmh, transporterPhone, imageFile, latitude, longitude, lang = "en" } = input;
  const errors: Record<string, string> = {};
  let valid = true;

  if (!/^[A-Za-z\/\-\s]{5,30}$/.test(transporterName)) {
    errors.transporterName =
      lang === "en"
        ? "Transporter name must be 5–30 letters"
        : "የመጓጓዣ ሰጪ ስም ከ5-30 ፊደላት አለበት";
    valid = false;
  }

  if (!/^[\u1200-\u137F\s\/\-]{5,30}$/.test(transporterNameAmh)) {
    errors.transporterNameAmh =
      lang === "en"
        ? "Transporter name must be 5–30 Amharic letters"
        : "የመጓጓዣ ሰጪ ስም ከ5-30 ፊደላት አለበት";
    valid = false;
  }

  const phoneRegex = /^(09|07)\d{8}$/;
  if (!phoneRegex.test(transporterPhone)) {
    errors.transporterPhone =
      lang === "en"
        ? "Phone must start with 09 or 07 and be 10 digits"
        : "ስልክ ቁጥር በ09 ወይም 07 ይጀምር እና 10 አሃዞች አለበት";
    valid = false;
  }

  if (!imageFile) {
    errors.image = lang === "en" ? "Please provide an image" : "እባክዎ ምስል ያስገቡ";
    valid = false;
  }

  if (!latitude || !longitude) {
    errors.location = lang === "en" ? "Please provide location" : "እባክዎ መገኛ ያስገቡ";
    valid = false;
  }

  return { valid, errors };
}
