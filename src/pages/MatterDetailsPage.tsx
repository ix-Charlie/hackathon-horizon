import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  ChevronRight, 
  Folder, 
  FileText, 
  MoreVertical, 
  Upload, 
  Plus, 
  Search,
  MessageSquare,
  BarChart3,
  Users,
  Activity,
  FileSearch,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockMatters, mockFolders, mockFiles } from '@/data/mockData';
import { cn } from '@/lib/utils';

export default function MatterDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const matter = mockMatters.find(m => m.id === id) || mockMatters[0];
  
  const folders = mockFolders.filter(f => f.matter_id === matter.id);
  const files = mockFiles.filter(f => f.matter_id === matter.id);

  return (
    <div className="space-y-8 max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="h-10 w-10 border border-border" onClick={() => navigate('/app/vault')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight">{matter.name}</h1>
              <Badge variant="default" className="rounded-md h-6">{matter.status}</Badge>
            </div>
            <div className="flex items-center gap-2 mt-1 text-muted-foreground text-sm">
              <span className="font-bold">{matter.matter_id}</span>
              <Separator orientation="vertical" className="h-3 mx-1" />
              <span>{matter.client_name}</span>
              <Separator orientation="vertical" className="h-3 mx-1" />
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Updated {new Date(matter.updated_at).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl border-border/50 gap-2" onClick={() => navigate('/app/chat')}>
            <MessageSquare className="h-4 w-4" />
            Discuss Matter
          </Button>
          <Button className="rounded-xl shadow-lg shadow-primary/20 gap-2" onClick={() => navigate('/app/matter-brief')}>
            <BarChart3 className="h-4 w-4" />
            Generate Brief
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        <div className="xl:col-span-3 space-y-8">
          <Card className="border-border/50 bg-card/60 overflow-hidden rounded-3xl">
            <Tabs defaultValue="files" className="w-full">
              <CardHeader className="pb-0 border-b border-border/50 bg-secondary/30">
                <div className="flex items-center justify-between mb-4">
                   <TabsList className="bg-background/50 pointer-events-auto">
                    <TabsTrigger value="files">All Files</TabsTrigger>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="activity">Recent Activity</TabsTrigger>
                  </TabsList>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8"><Search className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8"><Plus className="h-4 w-4" /></Button>
                    <Button variant="outline" size="sm" className="h-8 rounded-lg border-border/50 gap-2">
                      <Upload className="h-3 w-3" />
                      Upload
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <TabsContent value="files" className="mt-0">
                  <div className="grid grid-cols-1 md:grid-cols-4 min-h-[500px]">
                    <div className="border-r border-border/50 p-4 bg-secondary/10">
                      <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4">Folders</h4>
                      <div className="space-y-1">
                        {folders.map(f => (
                          <button key={f.id} className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-secondary/50 text-left group">
                            <Folder className="h-4 w-4 text-primary shrink-0" />
                            <span className="flex-1 truncate group-hover:text-foreground transition-colors">{f.name}</span>
                            <ChevronRight className="h-3 w-3 text-muted-foreground" />
                          </button>
                        ))}
                        <Button variant="ghost" className="w-full justify-start gap-3 h-9 text-muted-foreground text-xs font-semibold px-3 border border-dashed border-border/50 mt-4">
                          <Plus className="h-3 w-3" />
                          New Folder
                        </Button>
                      </div>
                    </div>
                    <div className="md:col-span-3 p-0">
                       <table className="w-full text-left">
                          <thead className="border-b border-border/50 text-[10px] font-bold text-muted-foreground uppercase tracking-widest bg-secondary/5">
                            <tr>
                              <th className="px-6 py-4">Name</th>
                              <th className="px-6 py-4">Type</th>
                              <th className="px-6 py-4">Size</th>
                              <th className="px-6 py-4">Status</th>
                              <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border/20">
                            {files.map((file) => (
                              <tr key={file.id} className="group hover:bg-secondary/30 transition-colors cursor-pointer">
                                <td className="px-6 py-4">
                                  <div className="flex items-center gap-3">
                                    <FileText className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                                    <span className="text-sm font-medium">{file.name}</span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase">{file.type}</td>
                                <td className="px-6 py-4 text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</td>
                                <td className="px-6 py-4">
                                   <Badge variant="outline" className="text-[10px] font-bold uppercase border-emerald-500/20 text-emerald-500 bg-emerald-500/5">Analyzed</Badge>
                                </td>
                                <td className="px-6 py-4 text-right">
                                  <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </td>
                              </tr>
                            ))}
                            {files.length === 0 && (
                              <tr>
                                <td colSpan={5} className="px-6 py-20 text-center text-muted-foreground">
                                  <p className="text-sm italic">No files in root folder. Select a folder to view contents.</p>
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="overview" className="p-8 space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-6 rounded-2xl bg-secondary/20 border border-border/50">
                        <FileSearch className="h-5 w-5 text-primary mb-3" />
                        <h5 className="font-bold mb-1">Clause Extraction</h5>
                        <p className="text-xs text-muted-400">124 key clauses identified across 12 documents.</p>
                      </div>
                      <div className="p-6 rounded-2xl bg-secondary/20 border border-border/50">
                        <Users className="h-5 w-5 text-primary mb-3" />
                        <h5 className="font-bold mb-1">Counterparties</h5>
                        <p className="text-xs text-muted-400">TechCorp Inc, Marwan Holdings, Sarah Smith.</p>
                      </div>
                      <div className="p-6 rounded-2xl bg-secondary/20 border border-border/50">
                        <Activity className="h-5 w-5 text-primary mb-3" />
                        <h5 className="font-bold mb-1">Risk Profile</h5>
                        <p className="text-xs text-muted-400">Moderate risk identified in liability limitations.</p>
                      </div>
                   </div>
                   <div className="space-y-4">
                     <h4 className="font-bold text-lg">Matter Description</h4>
                     <p className="text-muted-foreground leading-relaxed">
                       {matter.description || "This matter pertains to the ongoing litigation between the client and TechCorp regarding the non-fulfillment of software development milestones specified in the Master Service Agreement dated Jan 2023."}
                     </p>
                   </div>
                </TabsContent>
              </CardContent>
            </Tabs>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="border-border/50 bg-card/60 rounded-3xl">
             <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Matter Data</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Client Name</span>
                  <span className="text-sm font-semibold">{matter.client_name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Matter ID</span>
                  <span className="text-sm font-semibold">{matter.matter_id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <Badge variant="secondary" className="rounded-md">{matter.status}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Practice Area</span>
                  <span className="text-sm font-semibold">{matter.type}</span>
                </div>
                <Separator className="bg-border/50" />
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Total Files</span>
                  <span className="text-sm font-semibold">14</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Storage Used</span>
                  <span className="text-sm font-semibold">124.5 MB</span>
                </div>
             </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/60 rounded-3xl">
             <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Tags</CardTitle>
             </CardHeader>
             <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="border-border/50 bg-secondary/30">Urgent</Badge>
                  <Badge variant="outline" className="border-border/50 bg-secondary/30">Litigation</Badge>
                  <Badge variant="outline" className="border-border/50 bg-secondary/30">Contract-Dispute</Badge>
                  <Badge variant="outline" className="border-border/50 bg-secondary/30">Discovery</Badge>
                </div>
                <Button variant="ghost" className="w-full mt-4 text-[10px] font-bold uppercase text-primary tracking-widest h-8">Edit Tags</Button>
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
