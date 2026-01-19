interface ScheduleTableHeaderProps {
  status: any; // Replace with your actual type
}

const ScheduleTableHeader: React.FC<ScheduleTableHeaderProps> = ({ status }) => {
  const bgColor = status.setting?.theme === "light" ? "bg-gray-200" : "bg-gray-500";

  const headerTitles = [
    { en: "SN", am: "ተ.ቁ", width: "w-[90px]" },
    { en: "Bus Code", am: "የአውቶቢስ ቁጥር", width: "w-[160px]" },
    { en: "Source City", am: "መነሻ ከተማ", width: "w-[200px] md:w-[250px]" },
    { en: "Destination City", am: "መዳረሻ ከተማ", width: "w-[180px] md:w-[250px]" },
    { en: "Date", am: "ቀን", width: "w-[160px]" },
  ];

  return (
    <div className="flex justify-center">
      <div className="overflow-x-auto md:mr-1">
        <div className={`flex w-full space-x-1 sm:space-x-2 ${bgColor}`}>
          {headerTitles.map((title, idx) => (
            <p
              key={idx}
              className={`border border-gray-300 rounded-sm flex justify-center items-center ${title.width} text-[13px] sm:text-[16px]`}
            >
              {status.setting?.lang === "en" ? title.en : title.am}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScheduleTableHeader;
