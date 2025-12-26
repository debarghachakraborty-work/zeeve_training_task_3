"use client"

import React, { useState, useRef, useEffect } from "react";
import { BellIcon, PhoneIcon, CircleUserRound } from "lucide-react";
import axiosInstance from "@/lib/axiosInstance";
import { useRouter } from "next/navigation";

export default function Topbar() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await axiosInstance.post("auth/logout");
    } catch (err) {
      console.error("Logout failed", err);
    } finally {
      setLoading(false);
      router.push("/auth/login");
    }
  };

  return (
    <>
      <header className="w-full h-26 pb-2 p-4 flex items-center justify-end px-4 border-b border-gray-700 shadow-sm  top-0 left-0 right-0  ">
        <div className="gap-2 flex items-center justify-between mr-6">
          <button style={{ background: "#5D3FD3" }} className="p-2 cursor-pointer w-64 flex justify-center rounded-sm text-white text-2xl mr-4">
            <PhoneIcon style={{ height: "auto", marginRight: "8px" }} color="white" />Talk to Expert
          </button>
          <div ref={ref} className="relative">
            <button
              onClick={() => setOpen((s) => !s)}
              aria-haspopup="true"
              aria-expanded={open}
              className="flex items-center rounded-full focus:outline-none mr-4"
            >
              <CircleUserRound size={40} />
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-40 bg-white rounded shadow-md z-50">
                <button
                  onClick={handleLogout}
                  disabled={loading}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  {loading ? "Logging out..." : "Logout"}
                </button>
              </div>
            )}
          </div>
          <BellIcon className="mr-4" size={30} />
        </div>
      </header>
    </>
  );
}