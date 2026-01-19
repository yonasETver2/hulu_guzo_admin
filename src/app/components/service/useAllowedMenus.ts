// ===============================
// hooks/useAllowedMenus.ts
// ===============================
import { useEffect, useState } from "react";

export function useAllowedMenus(userId?: string) {
  const [allowedMenuIds, setAllowedMenuIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!userId) return;

    const fetchAllowedMenu = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(`/api/getUserMenu?sign_up_id=${userId}`);
        if (!res.ok) throw new Error("Failed to fetch allowed menus");

        const data = await res.json();
        setAllowedMenuIds(data.urlIds || []);
      } catch (err: any) {
        setError(err.message || "Server error");
        setAllowedMenuIds([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAllowedMenu();
  }, [userId]);

  return { allowedMenuIds, loading, error };
}

