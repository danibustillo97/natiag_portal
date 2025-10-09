"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Sidebar } from "./Sidebar";
import { useAuth } from "@/lib/hooks/useAuth";
import { useRouter } from "next/navigation";

interface HeaderProps {
  user?: {
    id?: string;
    email?: string | null;
    user_metadata?: {
      full_name?: string;
      avatar_url?: string;
    };
  };
}

export default function Header({ user }: HeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  return (
    <header className="border-b border-white/10 bg-gray-900 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
              <span className="sr-only">Menú</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 bg-gray-900 border-white/10">
            <Sidebar />
          </SheetContent>
        </Sheet>

        <div className="relative">
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
              isSearchOpen
                ? "bg-white/10 text-white"
                : "text-white/60 hover:text-white hover:bg-white/5"
            } transition-colors`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <span className="hidden sm:inline">Buscar...</span>
          </button>

          {isSearchOpen && (
            <div className="absolute top-full left-0 mt-2 w-72 bg-gray-800 rounded-lg shadow-lg border border-white/10 p-2">
              <input
                type="text"
                placeholder="Buscar eventos, proveedores..."
                className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                autoFocus
              />
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative text-white/60 hover:text-white transition-colors">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          </svg>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full text-xs flex items-center justify-center">
            3
          </span>
        </button>

        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={user?.user_metadata?.avatar_url || ""} />
            <AvatarFallback className="bg-blue-600">
              {user?.user_metadata?.full_name?.charAt(0) || user?.email?.charAt(0) || "U"}
            </AvatarFallback>
          </Avatar>
          <div className="hidden md:block">
            <p className="text-sm font-medium">{user?.user_metadata?.full_name || "Usuario"}</p>
            <p className="text-xs text-white/60">{user?.email || "admin@natiag.com"}</p>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleSignOut}
            className="text-white/60 hover:text-white hover:bg-white/5"
          >
            Cerrar Sesión
          </Button>
        </div>
      </div>
    </header>
  );
}