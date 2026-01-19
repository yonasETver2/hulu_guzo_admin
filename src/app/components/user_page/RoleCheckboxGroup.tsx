"use client";

type MenuItem = {
  id: string;       // or number if IDs are numbers
  label: string;
};

type RoleCheckboxGroupProps = {
  menuItems: MenuItem[];
  selectedRoles: string[];  // assuming IDs are strings
  handleRoleChange: (id: string) => void;
  handleSelectAll: (checked: boolean) => void;
  lang: "en" | "am"; // your supported languages
};

export default function RoleCheckboxGroup({
  menuItems,
  selectedRoles,
  handleRoleChange,
  handleSelectAll,
  lang,
}: RoleCheckboxGroupProps) {
  return (
    <div className="border rounded p-3">
      <p className="font-semibold mb-2">
        {lang === "en" ? "Select Roles / Menus" : "ድርሻዎችን ይምረጡ"}
      </p>

      {/* Select All */}
      <label className="flex items-center gap-2 mb-2 cursor-pointer font-semibold">
        <input
          type="checkbox"
          checked={selectedRoles.length === menuItems.length}
          onChange={(e) => handleSelectAll(e.target.checked)}
        />
        <span>{lang === "en" ? "Select All" : "ሁሉንም ምረጡ"}</span>
      </label>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 max-h-64 overflow-y-auto">
        {menuItems.map((item) => (
          <label
            key={item.id}
            className="flex items-center gap-2 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={selectedRoles.includes(item.id)}
              onChange={() => handleRoleChange(item.id)}
            />
            <span>{item.label}</span>
          </label>
        ))}
      </div>

      {selectedRoles.length > 0 && (
        <div className="text-sm text-gray-600 dark:text-gray-300 mt-2">
          Selected IDs: {[...selectedRoles].sort().join(", ")}
        </div>
      )}
    </div>
  );
}
