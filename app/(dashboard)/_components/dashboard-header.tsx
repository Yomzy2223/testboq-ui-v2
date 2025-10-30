"use client";

import { Bell, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { currentUser } from "@/lib/mock-data";
import { getInitials } from "@/lib/utils";

export function DashboardHeader() {
  return (
    <header className="h-16 border-b border-gray-200/60 bg-white/80 backdrop-blur-sm flex items-center justify-between px-6 shadow-sm">
      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search assessments, participants..."
            className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-300 transition-all duration-200 placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative hover:bg-purple-50 rounded-xl transition-colors">
          <Bell className="h-5 w-5 text-gray-600" />
          <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-gradient-to-br from-rose-500 to-pink-500 border-2 border-white shadow-lg">
            3
          </Badge>
        </Button>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-4 ml-2 border-l border-gray-200/60">
          <div className="text-right">
            <div className="text-sm font-semibold text-gray-900">{currentUser.fullName}</div>
            <div className="text-xs text-gray-500 font-medium">{currentUser.role}</div>
          </div>
          <Avatar className="ring-2 ring-purple-100 ring-offset-2">
            <AvatarImage src={currentUser.avatar} alt={currentUser.fullName} />
            <AvatarFallback className="bg-gradient-to-br from-purple-600 to-indigo-600 text-white font-semibold">
              {getInitials(currentUser.fullName)}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
