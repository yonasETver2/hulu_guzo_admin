// ===============================
// utils/filterMenu.ts
// ===============================
export function filterMenu(menuItems: any[], allowedIds: number[], search: string) {
  return menuItems
    .filter((item) => allowedIds.includes(item.id))
    .filter((item) => item.label.toLowerCase().includes(search.toLowerCase()));
}

