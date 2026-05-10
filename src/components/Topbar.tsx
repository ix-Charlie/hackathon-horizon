import { Search, ChevronDown, Folder, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockUser } from '@/data/mockData';

export const Topbar = () => {
  return (
    <header className="h-14 border-b border-[#1A1A1A] px-6 flex items-center justify-between shrink-0 bg-[#0A0A0A]">
      <div className="flex items-center gap-4">
        <span className="text-sm font-semibold text-white">Horizon</span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 gap-2 text-[#71717A] hover:bg-[#161616] hover:text-white border border-[#262626] rounded-lg">
              <Folder className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">Select Matter</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="bg-[#0F0F0F] border-[#262626] text-white">
            <DropdownMenuItem className="hover:bg-[#1A1A1A]">Sterling Estate Dispute</DropdownMenuItem>
            <DropdownMenuItem className="hover:bg-[#1A1A1A]">Rivera vs. TechCorp</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="h-8 w-8 text-[#52525B] hover:text-white">
          <Search className="w-4 h-4" />
        </Button>
        <Avatar className="h-7 w-7 border border-[#262626]">
          <AvatarImage src={mockUser.avatar_url} />
          <AvatarFallback>HI</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
};
