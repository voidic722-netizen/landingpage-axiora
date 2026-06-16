"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { siteConfig } from "@/lib/config";

interface NavMobileMenuProps {
  readonly activeSection: string;
}

export function NavMobileMenu({ activeSection }: NavMobileMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full w-9 h-9"
          aria-label="Buka menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="w-72 p-0 border-l border-slate-100">
        <div className="flex flex-col h-full px-6 pt-8 pb-10 gap-8">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="text-slate-950 font-semibold text-base"
          >
            {siteConfig.name}
          </Link>

          <nav className="flex flex-col gap-1">
            {siteConfig.nav.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-2.5 rounded-full text-sm transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-600 font-medium"
                      : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto">
            <Button
              asChild
              className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium"
            >
              <Link href={siteConfig.loginUrl} onClick={() => setOpen(false)}>
                Masuk ke Platform
              </Link>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}