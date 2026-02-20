import Link from "next/link";
import Image from "next/image";
import { 
  LayoutDashboard, 
  BarChart3, 
  Database, 
  Settings, 
  ChevronDown 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils"; // Standard Shadcn utility

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/", active: true },
  { label: "Insights", icon: BarChart3, href: "/insights", active: false },
  { label: "Data Explorer", icon: Database, href: "/explorer", active: false },
  { label: "Admin Panel", icon: Settings, href: "/admin", active: false },
];

export default function Sidebar() {
  return (
    <div className="flex flex-col w-64 h-screen bg-[#1e293b] text-slate-300">
      {/* 1. Logo Section */}
      <div className="p-5 flex h-20 items-center gap-2">
        <Image 
          src="/images/IS-logo.png" 
          alt="Insight Stream Logo"
          width={300}
          height={100}
          priority
        />
      </div>

      {/* 2. Navigation Links */}
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => (
          <Link key={item.label} href={item.href}>
            <Button
              variant="ghost"
              className={cn(
                "w-full justify-start gap-3 px-3 py-6 text-base font-normal hover:bg-slate-800 hover:text-white transition-all",
                item.active && "bg-slate-700/50 text-white border-l-4 border-amber-400 rounded-none"
              )}
            >
              <item.icon className={cn("h-5 w-5", item.active ? "text-amber-400" : "text-slate-400")} />
              {item.label}
            </Button>
          </Link>
        ))}
      </nav>

      {/* 3. User Profile Section (Bottom) */}
      <div className="p-4 border-t border-slate-700/50">
        <Button variant="ghost" className="w-full justify-between px-2 py-8 hover:bg-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-500 overflow-hidden">
                {/* User Avatar Placeholder */}
                <img src="https://github.com/shadcn.png" alt="User avatar" />
            </div>
            <div className="flex flex-col items-start overflow-hidden">
              <span className="text-sm font-medium text-white truncate w-32">analyst@acme.com</span>
            </div>
          </div>
          <ChevronDown className="h-4 w-4 text-slate-500" />
        </Button>
      </div>
    </div>
  );
}