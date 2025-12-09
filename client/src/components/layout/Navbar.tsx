import { Menu, Search, User, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="bg-primary text-white w-full z-50 relative">
      <div className="container mx-auto px-4">
        {/* Top small bar */}
        <div className="flex justify-between items-center py-2 text-xs border-b border-blue-600/30">
          <div className="flex gap-4">
            <span className="hover:underline cursor-pointer">Personal</span>
            <span className="hover:underline cursor-pointer opacity-80">Business</span>
            <span className="hover:underline cursor-pointer opacity-80">Commercial</span>
          </div>
          <div className="flex gap-4">
            <span className="hover:underline cursor-pointer">Schedule a meeting</span>
            <span className="hover:underline cursor-pointer">Customer Service</span>
            <span className="hover:underline cursor-pointer">Español</span>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center gap-8">
            {/* Logo Placeholder */}
            <div className="text-2xl font-bold tracking-tight uppercase flex items-center gap-2">
              <div className="w-8 h-8 bg-white text-primary rounded-full flex items-center justify-center font-black text-xl">
                C
              </div>
              CHASE
            </div>

            {/* Desktop Links */}
            <div className="hidden lg:flex gap-6 text-sm font-medium">
              <div className="group relative flex items-center gap-1 cursor-pointer hover:bg-blue-700/50 px-2 py-1 rounded transition-colors">
                Checking <ChevronDown className="w-4 h-4" />
              </div>
              <div className="group relative flex items-center gap-1 cursor-pointer hover:bg-blue-700/50 px-2 py-1 rounded transition-colors">
                Savings <ChevronDown className="w-4 h-4" />
              </div>
              <div className="group relative flex items-center gap-1 cursor-pointer hover:bg-blue-700/50 px-2 py-1 rounded transition-colors">
                Credit Cards <ChevronDown className="w-4 h-4" />
              </div>
              <div className="group relative flex items-center gap-1 cursor-pointer hover:bg-blue-700/50 px-2 py-1 rounded transition-colors">
                Home Loans <ChevronDown className="w-4 h-4" />
              </div>
              <div className="group relative flex items-center gap-1 cursor-pointer hover:bg-blue-700/50 px-2 py-1 rounded transition-colors">
                Auto <ChevronDown className="w-4 h-4" />
              </div>
              <div className="group relative flex items-center gap-1 cursor-pointer hover:bg-blue-700/50 px-2 py-1 rounded transition-colors">
                Investments <ChevronDown className="w-4 h-4" />
              </div>
              <div className="group relative flex items-center gap-1 cursor-pointer hover:bg-blue-700/50 px-2 py-1 rounded transition-colors">
                Education & Goals <ChevronDown className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Search className="w-5 h-5 cursor-pointer hover:opacity-80" />
            <Button variant="ghost" className="lg:hidden text-white hover:bg-blue-700">
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
