"use client";

interface BusDropdownProps {
  status: {
    setting?: {
      lang?: "en" | string;
      theme?: "light" | string;
    };
  };
  bus: {
    busCodes: string[];
    showBusDropdown: boolean;
    setShowBusDropdown: (v: boolean) => void;
    busSearch: string;
    loadingBusCodes: boolean;
    filteredBusOptions: string[];
    handleSearchBus: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleBusCheck: (code: string) => void;
  };
}

export default function BusDropdown({ status, bus }: BusDropdownProps) {
  const {
    busCodes,
    showBusDropdown,
    setShowBusDropdown,
    busSearch,
    loadingBusCodes,
    filteredBusOptions,
    handleSearchBus,
    handleBusCheck,
  } = bus;

  return (
    <div className="bus-dropdown-wrapper relative">
      <label>
        {status.setting?.lang === "en" ? "Bus Codes" : "የአውቶቢስ ቁጥር"}
      </label>

      {/* Dropdown button */}
      <div
        className={`border px-2 py-1 rounded cursor-pointer ${
          status.setting?.theme === "light" ? "bg-white" : "bg-gray-600"
        }`}
        onClick={() => setShowBusDropdown(!showBusDropdown)}
      >
        {busCodes.includes("ALL")
          ? status.setting?.lang === "en"
            ? "All Buses"
            : "ሁሉም አውቶቢሶች"
          : busCodes.length === 0
          ? status.setting?.lang === "en"
            ? "Select Bus"
            : "አውቶቢስ ይምረጡ"
          : busCodes.join(", ")}
      </div>

      {/* Dropdown List */}
      {showBusDropdown && (
        <div
          className={`absolute left-0 z-50 w-full mt-1 ${
            status.setting?.theme === "light" ? "bg-white" : "bg-gray-600"
          } border rounded shadow-lg max-h-60 overflow-y-auto`}
        >
          {/* Search */}
          <div
            className={`p-2 sticky top-0 ${
              status.setting?.theme === "light" ? "bg-white" : "bg-gray-600"
            } border-b`}
          >
            <input
              type="text"
              placeholder="Search bus..."
              value={busSearch}
              onChange={handleSearchBus}
              className="border p-1 w-full rounded"
            />
          </div>

          {loadingBusCodes && (
            <div className="p-3 text-center text-gray-500">Loading...</div>
          )}

          {!loadingBusCodes && (
            <label className="flex items-center gap-2 p-2 cursor-pointer">
              <input
                type="checkbox"
                checked={busCodes.includes("ALL")}
                onChange={() => handleBusCheck("ALL")}
              />
              Select All
            </label>
          )}

          {!loadingBusCodes &&
            filteredBusOptions.map((bus) => (
              <label
                key={bus}
                className="flex items-center gap-2 px-2 py-1 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={busCodes.includes(bus)}
                  onChange={() => handleBusCheck(bus)}
                />
                {bus}
              </label>
            ))}

          {!loadingBusCodes && filteredBusOptions.length === 0 && (
            <div className="p-3 text-center text-gray-400">
              {status.setting?.lang === "en"
                ? "No buses found"
                : "ምንም የባስ ወንበር አልተገኘም"}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
