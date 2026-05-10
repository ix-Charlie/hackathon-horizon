import { useState } from 'react';
import { 
  FolderPlus, 
  Upload, 
  RefreshCw, 
  Search, 
  LayoutGrid, 
  List, 
  MoreVertical, 
  Briefcase,
  Filter,
  ChevronDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockMatters } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

export default function VaultPage() {
  const navigate = useNavigate();
  const [view, setView] = useState<'grid' | 'list'>('grid');

  return (
    <div className="space-y-8 max-w-[1240px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Matters Vault</h1>
          <p className="text-muted-foreground mt-1">Organize matters, folders, and legal documents for AI processing.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl border-border/50 gap-2">
            <RefreshCw className="h-4 w-4" />
            Sync
          </Button>
          <Button variant="outline" className="rounded-xl border-border/50 gap-2">
            <Upload className="h-4 w-4" />
            Upload Files
          </Button>
          <Button className="rounded-xl shadow-lg shadow-primary/20 gap-2">
            <FolderPlus className="h-4 w-4" />
            New Matter
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all-matters" className="w-full">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8 pb-4 border-b border-border/50">
          <TabsList className="bg-secondary/50 p-1 rounded-xl">
            <TabsTrigger value="all-matters" className="rounded-lg px-6">All Matters</TabsTrigger>
            <TabsTrigger value="all-files" className="rounded-lg px-6">All Files</TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Filter matters..." className="pl-9 h-10 bg-secondary/30 border-border/50" />
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="h-10 w-10 border-border/50 bg-secondary/30">
                  <Filter className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Status: Open</DropdownMenuItem>
                <DropdownMenuItem>Status: Closed</DropdownMenuItem>
                <DropdownMenuItem>Type: Litigation</DropdownMenuItem>
                <DropdownMenuItem>Type: Corporate</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="flex items-center border border-border/50 rounded-lg overflow-hidden bg-secondary/30">
              <Button 
                variant="ghost" 
                size="icon" 
                className={cn("h-10 w-10 rounded-none", view === 'grid' && "bg-background text-primary")}
                onClick={() => setView('grid')}
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className={cn("h-10 w-10 rounded-none", view === 'list' && "bg-background text-primary")}
                onClick={() => setView('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <TabsContent value="all-matters">
          {view === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {mockMatters.map((matter) => (
                <div 
                  key={matter.id} 
                  className="group bg-[#161616] border border-[#262626] hover:border-[#3F3F46] p-5 rounded-2xl transition-all cursor-pointer shadow-sm"
                  onClick={() => navigate(`/app/vault/${matter.id}`)}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-[#1A1A1A] rounded-xl border border-[#262626] group-hover:border-[#3F3F46] transition-all">
                      <Briefcase className="w-6 h-6 text-[#A1A1AA]" />
                    </div>
                    <span className={cn(
                      "px-2 py-1 text-[10px] font-bold rounded uppercase tracking-wider",
                      matter.status === 'Open' ? "bg-[#121D1A] text-[#10B981]" : "bg-[#271616] text-[#EF4444]"
                    )}>
                      {matter.status}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg mb-1 truncate text-white">{matter.name}</h3>
                  <p className="text-xs text-[#71717A] font-mono mb-4">{matter.matter_id}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-[#262626]">
                    <span className="text-[10px] text-[#52525B] font-bold uppercase tracking-widest">{matter.type}</span>
                    <span className="text-[10px] text-[#71717A]">
                      {new Date(matter.updated_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Card className="border-border/50 bg-card/60">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-border/50 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                      <th className="px-6 py-4">Matter Name</th>
                      <th className="px-6 py-4">Matter ID</th>
                      <th className="px-6 py-4">Client</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Type</th>
                      <th className="px-6 py-4">Last Updated</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/20">
                    {mockMatters.map((matter) => (
                      <tr 
                        key={matter.id} 
                        className="group hover:bg-secondary/30 transition-colors cursor-pointer"
                        onClick={() => navigate(`/app/vault/${matter.id}`)}
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <Briefcase className="h-4 w-4 text-primary" />
                            <span className="font-bold text-sm group-hover:text-primary transition-colors">{matter.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-xs font-medium text-muted-foreground">{matter.matter_id}</td>
                        <td className="px-6 py-4 text-sm">{matter.client_name}</td>
                        <td className="px-6 py-4">
                          <Badge variant={matter.status === 'Open' ? 'default' : 'secondary'} className="rounded-md text-[10px]">
                            {matter.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant="outline" className="text-[9px] font-bold uppercase py-0 px-2 border-border/50">
                            {matter.type}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-xs text-muted-foreground">
                          {new Date(matter.updated_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </TabsContent>
        
        <TabsContent value="all-files">
          <div className="flex flex-col items-center justify-center p-20 bg-secondary/10 rounded-3xl border border-dashed border-border/50 text-center">
            <div className="h-16 w-16 bg-secondary/50 rounded-2xl flex items-center justify-center mb-6">
              <Upload className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold mb-2">No standalone files yet</h3>
            <p className="text-muted-foreground max-w-sm">Files are typically organized within matters. Upload files to a specific matter to begin AI analysis.</p>
            <Button className="mt-8 rounded-full">Go to Matters</Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
