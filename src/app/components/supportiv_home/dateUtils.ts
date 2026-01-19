
// ---------------------------
// utils/dateUtils.ts
// ---------------------------
export const convertDateToDbFormat = (displayDate: string) => {
  const date = new Date(displayDate);
  if (isNaN(date.getTime())) return "";
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const convertToDbTime = (displayTime: string) => {
  const [time, modifier] = displayTime.split(" ");
  let [hours, minutes] = time.split(":").map(Number);
  if (modifier) {
    if (modifier.toUpperCase() === "PM" && hours < 12) hours += 12;
    if (modifier.toUpperCase() === "AM" && hours === 12) hours = 0;
  }
  return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:00`;
};

