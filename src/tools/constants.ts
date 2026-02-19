import { LABELS } from "./languages";

//provider ID
export const CONST = {
  transporterID: {
    //transport provider
    id: 100456, // Walya Bus
    // id: 120986, // Zemen Bus
    // //id: 247819, // Sky Bus
    // id: 452378, // Selam Bus
  },
};

// Bus code options
export const busCode = [{ option: "Large Bus" }, { option: "Min Bus" }];

//month of the year
export const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**year generator */
export const currentYear = new Date().getFullYear();
const startYear = currentYear - 20; // 20 years before
const endYear = currentYear + 5; // 5 years after

const years = Array.from(
  { length: endYear - startYear + 1 }, // total number of years
  (_, i) => startYear + i,
);

export const yearOptions = years
  .slice() // make a copy to avoid mutating original
  .sort((a, b) => b - a) // sort descending
  .map((year) => ({
    value: year,
    label: year.toString(),
  }));

export const busLayout = {
  "Large Bus": {
    totalSeats: 64,
    rowSeats: { 1: 17, 2: 17, 3: 1, 4: 17, 5: 17 },
    blankIndices: { 4: [2, 9, 17], 5: [2, 9] },
  },
  "Min Bus": {
    totalSeats: 45,
    rowSeats: { 1: 12, 2: 12, 3: 1, 4: 12, 5: 12 },
    blankIndices: { 4: [7, 12], 5: [7] },
  },
};

export type BusCode = keyof typeof busLayout; // "Large Bus" | "Min Bus"

//gregorian
export const GREG_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const GREG_WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

//ethiopian month
export const ETH_MONTHS = [
  "መስከረም",
  "ጥቅምት",
  "ኅዳር",
  "ታኅሣሥ",
  "ጥር",
  "የካቲት",
  "መጋቢት",
  "ሚያዝያ",
  "ግንቦት",
  "ሰኔ",
  "ሐምሌ",
  "ነሐሴ",
  "ጳጉሜ",
];

//ethiopian week day
export const ETH_WEEKDAYS = ["እሁድ", "ሰኞ", "ማክሰኞ", "ረቡዕ", "ሐሙስ", "ዓርብ", "ቅዳሜ"];

type EthiopianTime = {
  hour: number; // 1–12
  minute: number;
  period: "day" | "night";
};

// from gregorian to ethiopian time
function gregorianToEthiopianTime(date: Date): EthiopianTime {
  const gHour = date.getHours();
  const minute = date.getMinutes();

  // Ethiopian hour calculation
  let ethHour = (gHour + 6) % 12;
  if (ethHour === 0) ethHour = 12;

  // Day: 6:00 AM – 5:59 PM
  const period = gHour >= 6 && gHour < 18 ? "day" : "night";

  return {
    hour: ethHour,
    minute,
    period,
  };
}

export const formatEthiopianTime = (date: Date): string => {
  const eth = gregorianToEthiopianTime(date);

  return `${eth.period === "day" ? "ቀን" : "ምሽት"} ${eth.hour}:${eth.minute
    .toString()
    .padStart(2, "0")} `;
};

//pars am pm format
export const parseAmPmTime = (time: string): Date => {
  const [timePart, modifier] = time.split(" "); // "02:30", "PM"
  let [hour, minute] = timePart.split(":").map(Number);

  if (modifier === "PM" && hour !== 12) hour += 12;
  if (modifier === "AM" && hour === 12) hour = 0;

  const date = new Date();
  date.setHours(hour, minute, 0, 0);
  return date;
};

type EthiopianDateTime = {
  year: number;
  month: number; // 1–13
  day: number;
  hour: number;
  minute: number;
  period: "day" | "night";
  weekday: number; // 0–6
};

//from ethiopian to gregorian date time
function gregorianToEthiopianDateTime(date: Date): EthiopianDateTime {
  const gYear = date.getFullYear();
  const gHour = date.getHours();
  const minute = date.getMinutes();
  const weekday = date.getDay(); // ✅ weekday number

  const isGregorianLeap =
    (gYear % 4 === 0 && gYear % 100 !== 0) || gYear % 400 === 0;

  const ethiopianNewYearDay = isGregorianLeap ? 12 : 11;
  const newYear = new Date(gYear, 8, ethiopianNewYearDay);

  let daysDiff = Math.floor(
    (date.getTime() - newYear.getTime()) / (1000 * 60 * 60 * 24),
  );

  let ethYear = gYear - (daysDiff >= 0 ? 7 : 8);

  if (daysDiff < 0) {
    const prevNewYear = new Date(gYear - 1, 8, (gYear - 1) % 4 === 0 ? 12 : 11);

    daysDiff = Math.floor(
      (date.getTime() - prevNewYear.getTime()) / (1000 * 60 * 60 * 24),
    );
  }

  const ethMonth = Math.floor(daysDiff / 30) + 1;
  const ethDay = (daysDiff % 30) + 1;

  let ethHour = (gHour + 6) % 12;
  if (ethHour === 0) ethHour = 12;

  const period = gHour >= 6 && gHour < 18 ? "day" : "night";

  return {
    year: ethYear,
    month: ethMonth,
    day: ethDay,
    hour: ethHour,
    minute,
    period,
    weekday, // ✅ added
  };
}

//formatted ethiopian date with week day
export const formatEthiopianDate = (date: Date): string => {
  const eth = gregorianToEthiopianDateTime(date);
  return `${ETH_WEEKDAYS[eth.weekday]}፣ ${ETH_MONTHS[eth.month - 1]} ${
    eth.day
  }፣  ${eth.year}`;
};

//ethiopian time like db format
export const formatEthiopianLocalDate = (date: Date): string => {
  const eth = gregorianToEthiopianDateTime(date);
  return `${eth.year}-${eth.month}-${eth.day}`;
};

//formatted ethiopian date with out week day
export const formatEthiopianDateNoWeekDay = (date: Date): string => {
  const eth = gregorianToEthiopianDateTime(date);
  return `${ETH_MONTHS[eth.month - 1]} ${eth.day}፣  ${eth.year}`;
};

export const formatEthiopianDateMonthYear = (date: Date): string => {
  const eth = gregorianToEthiopianDateTime(date);
  return `${eth.day}/${eth.month}/${eth.year}`;
};

//formatted gregorian calender with out week day
export const formatGregorianDateNoWeekDay = (date: Date): string => {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

//format to gregorian date/month/year
export const formatGregDateMonthYear = (date: Date): string => {
  return date.toLocaleDateString();
};

//Gregorian 12 hour format
export const formatGreg12Hour = (date: Date): string => {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

//formatted gregorian with time included
export const formatGregorianWithTime = (date: Date): string => {
  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

type EthiopianDate = {
  year: number;
  month: number; // 1–13
  day: number;
};
// Convert Gregorian date to Ethiopian date
export function gregorianToEthiopianDate(date: Date): EthiopianDate {
  const gYear = date.getFullYear();
  const isGregorianLeap =
    (gYear % 4 === 0 && gYear % 100 !== 0) || gYear % 400 === 0;

  const ethiopianNewYearDay = isGregorianLeap ? 12 : 11;
  const newYear = new Date(gYear, 8, ethiopianNewYearDay);

  let daysDiff = Math.floor(
    (date.getTime() - newYear.getTime()) / (1000 * 60 * 60 * 24),
  );

  let ethYear = gYear - (daysDiff >= 0 ? 7 : 8);

  if (daysDiff < 0) {
    const prevNewYear = new Date(gYear - 1, 8, (gYear - 1) % 4 === 0 ? 12 : 11);

    daysDiff = Math.floor(
      (date.getTime() - prevNewYear.getTime()) / (1000 * 60 * 60 * 24),
    );
  }

  return {
    year: ethYear,
    month: Math.floor(daysDiff / 30) + 1,
    day: (daysDiff % 30) + 1,
  };
}

//format local date to db style gregorian
export const formatLocalDate = (date: Date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

//format date date/month/year
export const formatDateMonthYear = (date: Date) => {
  {
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
    });
  }
};

export function getDaysInMonth(month: number, year: number): number {
  if (month === 13) return year % 4 === 3 ? 6 : 5; // Pagume leap
  return 30;
}

// Convert Ethiopian date to Gregorian
export function ethiopianToGregorian(ethDate: EthiopianDate): Date {
  const { year: eYear, month: eMonth, day: eDay } = ethDate;

  const approxGYear = eYear + 7;
  const isLeap =
    (approxGYear % 4 === 0 && approxGYear % 100 !== 0) ||
    approxGYear % 400 === 0;
  const newYearDay = isLeap ? 12 : 11;
  const newYear = new Date(approxGYear, 8, newYearDay);

  const daysFromNewYear = (eMonth - 1) * 30 + (eDay - 1);
  const gDate = new Date(newYear);
  gDate.setDate(newYear.getDate() + daysFromNewYear);

  return gDate;
}

// ✅a function that returns the menu items dynamically
export function getMenuItems(lang: "en" | "am" = "en") {
  return [
    {
      label: LABELS.insInfo[lang],
      href: "/components/InstInfo",
      imgUrl: "/assets/images/serviceImg/busProvider.gif",
      id: 1,
    },
    {
      label: LABELS.rigister[lang],
      href: "/components/register_bus",
      imgUrl: "/assets/images/serviceImg/registerBusInfo.gif",
      id: 2,
    },
    {
      label: LABELS.city[lang],
      href: "/components/city",
      imgUrl: "/assets/images/serviceImg/registerCity.jpg",
      id: 3,
    },
    {
      label: LABELS.driver[lang],
      href: "/components/driver",
      imgUrl: "/assets/images/serviceImg/rigisterDriver.jpg",
      id: 4,
    },
    {
      label: LABELS.supportive[lang],
      href: "/components/supportive",
      imgUrl: "/assets/images/serviceImg/rigisterSupportive.jpg",
      id: 5,
    },
    {
      label: LABELS.updateStaff[lang],
      href: "/components/updateStaff",
      imgUrl: "/assets/images/serviceImg/updateStaffInfo.jpg",
      id: 6,
    },
    {
      label: LABELS.assign[lang],
      href: "/components/assign",
      imgUrl: "/assets/images/serviceImg/assignBus.jpg",
      id: 7,
    },
    {
      label: LABELS.assignStation[lang],
      href: "/components/assignStation",
      imgUrl: "/assets/images/serviceImg/station.jpg",
      id: 8,
    },
    {
      label: LABELS.bus_seat[lang],
      href: "/components/seat",
      imgUrl: "/assets/images/serviceImg/busSeat.jpg",
      id: 9,
    },
    {
      label: LABELS.update[lang],
      href: "/components/updateRoot",
      imgUrl: "/assets/images/serviceImg/updateRoot.jpg",
      id: 10,
    },
    {
      label: LABELS.list[lang],
      href: "/components/list",
      imgUrl: "/assets/images/serviceImg/listBus.jpg",
      id: 11,
    },
    {
      label: LABELS.assignTravel[lang],
      href: "/components/assignTraveler",
      imgUrl: "/assets/images/serviceImg/assignTravel.jpg",
      id: 12,
    },
    {
      label: LABELS.live[lang],
      href: "/components/live",
      imgUrl: "/assets/images/serviceImg/live.jpg",
      id: 13,
    },
    {
      label: LABELS.AssigCondactor[lang],
      href: "/components/ConductorStaff",
      imgUrl: "/assets/images/serviceImg/assign_bus_condactor.png",
      id: 14,
    },
    {
      label: LABELS.createOfficeUser[lang],
      href: "/components/create_user",
      imgUrl: "/assets/images/serviceImg/createOfficeUser.jpg",
      id: 15,
    },
    {
      label: LABELS.AssignTaskUser[lang],
      href: "/components/user_page",
      imgUrl: "/assets/images/serviceImg/assignTask.jpg",
      id: 16,
    },

    {
      label: LABELS.checkConsistancy[lang],
      href: "/components/checkConsistancy",
      imgUrl: "/assets/images/serviceImg/dataConsistancy.jpg",
      textColor: "text-white",
      id: 17,
    },
    {
      label: LABELS.StatInfo[lang],
      href: "/components/statInfo",
      imgUrl: "/assets/images/serviceImg/statInfo.jpg",
      id: 18,
    },
    {
      label: LABELS.TicketOffice[lang],
      href: "/ticketComponents/home",
      imgUrl: "/assets/images/serviceImg/getTiket.jpg",
      id: 19,
    },
  ];
}

/* Regions */
const regions = [
  { en: "Addis Ababa", amh: "አዲስ አበባ" },
  { en: "Dire Dawa", amh: "ድሬ ዳዋ" },
  { en: "Oromia", amh: "ኦሮሚያ" },
  { en: "Amhara", amh: "አማራ" },
  { en: "Tigray", amh: "ትግራይ" },
  { en: "Sidama", amh: "ሲዳማ" },
  { en: "Somali", amh: "ሶማሊያ" },
  { en: "Benishangul-Gumuz", amh: "በኒሻንጉል ጉምዝ" },
  { en: "Afar", amh: "አፋር" },
  { en: "South Ethiopia", amh: "ደቡብ ኢትዮጵያ" },
  { en: "Southwest Ethiopia", amh: "ደቡብ ምዕራብ ኢትዮጵያ" },
  { en: "Central Ethiopia", amh: "ማህከላዊ ኢትዮጵያ" },
  { en: "Gambela", amh: "ጋምበላ" },
  { en: "Harari", amh: "ሀረሪ" },
];

/* Cities with region */
const destinationCityPair = [
  { en: "Abiy Addi", amh: "አቢይ ዓዲ", region: "Amhara" },
  { en: "Adama", amh: "አዳማ", region: "Oromia" },
  { en: "Addis Ababa", amh: "አዲስ አበባ", region: "Addis Ababa" },
  { en: "Addis Alem", amh: "አዲስ አለም", region: "Oromia" },
  { en: "Addis Zemen", amh: "አዲስ ዘመን", region: "Amhara" },
  { en: "Adet", amh: "አደት", region: "Amhara" },
  { en: "Adigrat", amh: "አዲግራት", region: "Tigray" },
  { en: "Adwa", amh: "አድዋ", region: "Tigray" },
  { en: "Agaro", amh: "አጋሮ", region: "Oromia" },
  { en: "Akaki", amh: "አካኪ", region: "Oromia" },
  { en: "Alaba", amh: "አላባ", region: "South Ethiopia" },
  { en: "Alamata", amh: "አላማታ", region: "Tigray" },
  { en: "Alitena", amh: "አሊተና", region: "Tigray" },
  { en: "Amba Mariam", amh: "አምባ ማርያም", region: "Amhara" },
  { en: "Ambo", amh: "አምቦ", region: "Oromia" },
  { en: "Ankober", amh: "አንኮበር", region: "Amhara" },
  { en: "Arba Minch", amh: "አርባ ምንጭ", region: "South Ethiopia" },
  { en: "Arboye", amh: "አርቦየ", region: "Oromia" },
  { en: "Asaita", amh: "አሳይታ", region: "Afar" },
  { en: "Asella", amh: "አሰላ", region: "Oromia" },
  { en: "Assosa", amh: "አሶሳ", region: "Benishangul-Gumuz" },
  { en: "Awasa", amh: "አዋሳ", region: "Sidama" },
  { en: "Awash", amh: "አዋሽ", region: "Afar" },
  { en: "Axum", amh: "አክሱም", region: "Tigray" },
  { en: "Baco", amh: "ባኮ", region: "Oromia" },
  { en: "Babille", amh: "ባቢሌ", region: "Oromia" },
  { en: "Badme", amh: "ባድመ", region: "Tigray" },
  { en: "Bahir Dar", amh: "ባሕር ዳር", region: "Amhara" },
  { en: "Bati", amh: "ባቲ", region: "Amhara" },
  { en: "Bedele", amh: "ቤደሌ", region: "Oromia" },
  { en: "Beica", amh: "ቤካ", region: "Southwest Ethiopia" },
  { en: "Bichena", amh: "ቢቸና", region: "Amhara" },
  { en: "Bishoftu", amh: "ቢሾፍቱ", region: "Oromia" },
  { en: "Bonga", amh: "ቦንጋ", region: "Southwest Ethiopia" },
  { en: "Burie Damote", amh: "ቡሪዬ ዳሞቴ", region: "Amhara" },
  { en: "Butajira", amh: "ቡታዥራ", region: "South Ethiopia" },
  { en: "Chencha", amh: "ቸንጫ", region: "South Ethiopia" },
  { en: "Chelenko", amh: "ቸለንኮ", region: "Oromia" },
  { en: "Chuahit", amh: "ቹአሂት", region: "Tigray" },
  { en: "Ciro", amh: "ጪሮ", region: "Oromia" },
  { en: "Dabat", amh: "ዳባት", region: "Amhara" },
  { en: "Dangila", amh: "ዳንግላ", region: "Amhara" },
  { en: "Dembidolo", amh: "ደምቢዶሎ", region: "Oromia" },
  { en: "Debre Berhan", amh: "ደብረ ብርሃን", region: "Amhara" },
  { en: "Debre Marqos", amh: "ደብረ ማርቆስ", region: "Amhara" },
  { en: "Debre Tabor", amh: "ደብረ ታቦር", region: "Amhara" },
  { en: "Debre Werq", amh: "ደብረ ወርቅ", region: "Amhara" },
  { en: "Debre Zebit", amh: "ደብረ ዘቢት", region: "Amhara" },
  { en: "Dejen", amh: "ደጀን", region: "Amhara" },
  { en: "Delgi", amh: "ደልጊ", region: "Amhara" },
  { en: "Dessie", amh: "ደሴ", region: "Amhara" },
  { en: "Dila", amh: "ዲላ", region: "South Ethiopia" },
  { en: "Dire Dawa", amh: "ድሬ ዳዋ", region: "Dire Dawa" },
  { en: "Dilo Bay", amh: "ዲሎ ባይ", region: "South Ethiopia" },
  { en: "Dolo Odo", amh: "ዶሎ ኦዶ", region: "Somali" },
  { en: "Durame", amh: "ዱራሜ", region: "South Ethiopia" },
  { en: "Fiche", amh: "ፊቸ", region: "Oromia" },
  { en: "Finicha'a", amh: "ፊኒቻ", region: "Oromia" },
  { en: "Finote Selam", amh: "ፍስኖት ሰላም", region: "Amhara" },
  { en: "Freweyni", amh: "ፍሬዊኒ", region: "Tigray" },
  { en: "Gambela", amh: "ጋምቤላ", region: "Gambela" },
  { en: "Gelemso", amh: "ገለምሶ", region: "Oromia" },
  { en: "Ghimbi", amh: "ግሕምቢ", region: "Oromia" },
  { en: "Ginir", amh: "ጊኒር", region: "Oromia" },
  { en: "Goba", amh: "ጎባ", region: "Oromia" },
  { en: "Gode", amh: "ጎዴ", region: "Somali" },
  { en: "Gondar", amh: "ጎንደር", region: "Amhara" },
  { en: "Gongoma", amh: "ጎንጎማ", region: "Oromia" },
  { en: "Gore", amh: "ጎሬ", region: "Oromia" },
  { en: "Gorgora", amh: "ጎርጎራ", region: "Amhara" },
  { en: "Harar", amh: "ሐረር", region: "Harari" },
  { en: "Hawassa", amh: "ሐዋሳ", region: "Sidama" },
  { en: "Hayq", amh: "ሐይቅ", region: "Amhara" },
  { en: "Holeta", amh: "ሆለታ", region: "Oromia" },
  { en: "Hosaena", amh: "ሆሳዕና", region: "South Ethiopia" },
  { en: "Humera", amh: "ሁሜራ", region: "Tigray" },
  { en: "Imi", amh: "ኢሚ", region: "Somali" },
  { en: "Jijiga", amh: "ጅጅጋ", region: "Somali" },
  { en: "Jimma", amh: "ጅማ", region: "Oromia" },
  { en: "Jinka", amh: "ጅንካ", region: "South Ethiopia" },
  { en: "Kombolcha", amh: "ኮምቦልቻ", region: "Amhara" },
  { en: "Lalibela", amh: "ላሊበላ", region: "Amhara" },
  { en: "Limmu Genet", amh: "ሊሙ ገነት", region: "Oromia" },
  { en: "Maji", amh: "ማጂ", region: "Southwest Ethiopia" },
  { en: "Maychew", amh: "ማይጨው", region: "Tigray" },
  { en: "Mek'ele", amh: "መቀሌ", region: "Tigray" },
  { en: "Mendi", amh: "መንዲ", region: "South Ethiopia" },
  { en: "Metemma", amh: "መተማ", region: "Amhara" },
  { en: "Metu", amh: "መቱ", region: "Oromia" },
  { en: "Mizan Teferi", amh: "ሚዛን ተፈሪ", region: "Southwest Ethiopia" },
  { en: "Mojo", amh: "ሞጆ", region: "Oromia" },
  { en: "Mota", amh: "ሞጣ", region: "Amhara" },
  { en: "Moyale", amh: "ሞያለ", region: "Oromia" },
  { en: "Negash", amh: "ነጋሽ", region: "Tigray" },
  { en: "Negele Boran", amh: "ነገሌ ቦረና", region: "Oromia" },
  { en: "Nekemte", amh: "ነቀምቴ", region: "Oromia" },
  { en: "Shashamane", amh: "ሻሸመኔ", region: "Oromia" },
  { en: "Shire Inda Selassie", amh: "ሽሬ እንደ ሥላሴ", region: "Tigray" },
  { en: "Shilavo", amh: "ሽላቮ", region: "Somali" },
  { en: "Sodo", amh: "ሶዶ", region: "South Ethiopia" },
  { en: "Sokoru", amh: "ሶኮሩ", region: "Oromia" },
  { en: "Tenta", amh: "ተንታ", region: "Amhara" },
  { en: "Tiya", amh: "ጥያ", region: "Amhara" },
  { en: "Tippi", amh: "ጢፒ", region: "South Ethiopia" },
  { en: "Tullu Milki", amh: "ቱሉ ምልኪ", region: "Oromia" },
  { en: "Turmi", amh: "ቱርሚ", region: "South Ethiopia" },
  { en: "Wacca", amh: "ዋቻ", region: "South Ethiopia" },
  { en: "Waliso", amh: "ዋሊሶ", region: "Oromia" },
  { en: "Walwal", amh: "ዋልዋል", region: "Somali" },
  { en: "Werder", amh: "ወርደር", region: "Somali" },
  { en: "Wereta", amh: "ወረታ", region: "Amhara" },
  { en: "Woldia", amh: "ወልዲያ", region: "Amhara" },
  { en: "Wolaita Sodo", amh: "ወላይታ ሶዶ", region: "South Ethiopia" },
  { en: "Wolleka", amh: "ወለቃ", region: "Amhara" },
  { en: "Wuchale", amh: "ውቃሌ", region: "Amhara" },
  { en: "Yabelo", amh: "ያቤሎ", region: "Oromia" },
  { en: "Yeha", amh: "ይሐ", region: "Tigray" },
  { en: "Yirga Alem", amh: "ይርጋ አለም", region: "South Ethiopia" },
  { en: "Ziway", amh: "ዚዋይ", region: "Oromia" },
];

// Method to sort regions ascending by English name
export const sortedRegions = regions.sort((a, b) => a.en.localeCompare(b.en));

// Method to sort cities ascending by English name
export const sortedDestinationCityPair = destinationCityPair.sort((a, b) =>
  a.en.localeCompare(b.en),
);

//get amharic city
// Example: assuming `item.SourceCity` is the English name
// and `lang` is either "en" or "amh"

export const getCityName = (sourceCity: string, lang: "en" | "amh") => {
  if (lang === "en") return sourceCity;

  // find the city in the dataset
  const city = destinationCityPair.find((c) => c.en === sourceCity);
  return city ? city.amh : sourceCity; // fallback to English if not found
};
