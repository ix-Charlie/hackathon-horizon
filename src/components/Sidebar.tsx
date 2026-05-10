import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  Plus,
  Folder,
  FileText,
  Search,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Briefcase
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { mockUser, mockChats } from '@/data/mockData';

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  to: string;
  collapsed?: boolean;
}

const SidebarItem = ({ icon: Icon, label, to, collapsed }: SidebarItemProps) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 group relative",
          isActive 
            ? "bg-[#1A1A1A] text-white" 
            : "text-[#A1A1AA] hover:bg-[#161616] hover:text-white"
        )
      }
    >
      <Icon className="h-5 w-5 shrink-0" />
      {!collapsed && <span className="text-sm font-medium">{label}</span>}
      {collapsed && (
        <div className="absolute left-full ml-2 px-2 py-1 bg-[#1A1A1A] text-white text-xs rounded border border-[#262626] opacity-0 group-hover:opacity-100 pointer-events-none z-50 transition-opacity whitespace-nowrap">
          {label}
        </div>
      )}
    </NavLink>
  );
};

export const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside 
      className={cn(
        "h-screen flex flex-col border-r border-[#262626] bg-[#0F0F0F] transition-all duration-300 relative",
        collapsed ? "w-[80px]" : "w-[240px]"
      )}
    >
      <div className="p-6 flex items-center justify-between">
        <div className={cn("flex items-center gap-2", collapsed && "justify-center w-full")}>
           <div className="h-6 w-6 flex items-center justify-center text-white">
            <svg viewBox="0 0 24 24" className="w-full h-full fill-current">
              <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
            </svg>
          </div>
          {!collapsed && <span className="text-lg font-bold tracking-tight text-white">Horizon</span>}
        </div>
      </div>

      <div className="px-3 space-y-1 mb-6">
        <SidebarItem icon={Plus} label="New chat" to="/app/chat" collapsed={collapsed} />
        <SidebarItem icon={Search} label="Search chats" to="/app/search" collapsed={collapsed} />
        <SidebarItem icon={Folder} label="Vault" to="/app/vault" collapsed={collapsed} />
        <SidebarItem icon={FileText} label="Matter Brief" to="/app/matter-brief" collapsed={collapsed} />
      </div>

      <ScrollArea className="flex-1 px-3">
        {!collapsed && (
          <div className="mb-4">
            <div className="flex items-center justify-between px-3 mb-4">
              <span className="text-[11px] font-medium text-[#71717A]">Your chats</span>
              <button className="text-[11px] text-[#71717A] hover:text-white transition-colors">Collapse</button>
            </div>
            <div className="space-y-1">
              {mockChats.map(chat => (
                <button
                  key={chat.id}
                  onClick={() => navigate(`/app/chat/${chat.id}`)}
                  className={cn(
                    "w-full text-left px-3 py-2 text-[13px] rounded-lg truncate transition-all",
                    location.pathname.includes(chat.id)
                      ? "bg-[#1A1A1A] text-white"
                      : "text-[#A1A1AA] hover:bg-[#161616] hover:text-white"
                  )}
                >
                  {chat.title}
                </button>
              ))}
            </div>
          </div>
        )}
      </ScrollArea>

      <div className="mt-auto p-3 border-t border-[#1A1A1A]">
        <SidebarItem icon={Settings} label="Settings" to="/app/settings" collapsed={collapsed} />
        <div className={cn(
          "flex items-center gap-3 p-2 mt-2 rounded-xl transition-all cursor-pointer",
          collapsed ? "justify-center" : "hover:bg-[#161616]"
        )}>
          <div className="h-8 w-8 rounded-full bg-orange-600 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
            HI
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold truncate text-[#F4F4F5]">hishamalix.amz</p>
              <p className="text-[10px] text-[#71717A] truncate">Enterprise</p>
            </div>
          )}
          {!collapsed && (
            <LogOut className="w-4 h-4 text-[#52525B] hover:text-white ml-auto" />
          )}
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="absolute -right-4 top-16 h-8 w-8 rounded-full border border-border bg-card shadow-md z-50 hover:bg-secondary"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </Button>
    </aside>
  );
};
