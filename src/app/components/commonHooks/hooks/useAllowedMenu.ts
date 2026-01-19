"use client";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";

export function useAllowedMenu() {
  const { data: session } = useSession();
  const userId = session?.user?.id;

  const [allowedMenuIds, setAllowedMenuIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    const fetchAllowedMenu = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/getUserMenu?sign_up_id=${userId}`);
        if (!res.ok) throw new Error("Failed to fetch allowed menus");

        const data = await res.json();
        setAllowedMenuIds(data.urlIds || []);
      } catch (err) {
        console.error(err);
        setAllowedMenuIds([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAllowedMenu();
  }, [userId]);

  return { allowedMenuIds, loading };
}
