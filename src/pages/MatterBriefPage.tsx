import { useState } from 'react';
import { 
  BarChart3, 
  ChevronDown, 
  Download, 
  Share2, 
  Printer, 
  Sparkles,
  AlertTriangle,
  Lightbulb,
  FileText,
  Scale,
  Clock,
  CheckCircle2,
  ListRestart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { mockMatters, mockInsights } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

const IntelligenceCard = ({ type, title, content, priority, icon: Icon }: any) => (
  <div className="group bg-[#161616] border border-[#262626] hover:border-[#3F3F46] p-6 rounded-3xl transition-all cursor-pointer shadow-sm">
    <div className="flex justify-between items-start mb-6">
       <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-[#A1A1AA]" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#52525B]">{type}</span>
       </div>
       <span className={cn(
         "px-2 py-0.5 text-[9px] font-bold uppercase rounded",
         priority === 'High' ? "bg-[#271616] text-[#EF4444]" : "bg-[#1A1A1A] text-[#71717A]"
       )}>
         {priority} Priority
       </span>
    </div>
    <h4 className="font-bold text-lg mb-3 text-white">{title}</h4>
    <div className="text-sm text-[#71717A] leading-relaxed space-y-2">
      {content.split('\n').map((line: string, i: number) => (
        <p key={i}>{line}</p>
      ))}
    </div>
    <div className="mt-6 pt-4 border-t border-[#262626] flex gap-4">
       <button className="text-[10px] font-bold uppercase text-white hover:underline transition-all">Draft Response</button>
       <button className="text-[10px] font-bold uppercase text-[#52525B] hover:text-[#71717A] transition-all underline decoration-[#262626] underline-offset-4">View Source</button>
    </div>
  </div>
);

export default function MatterBriefPage() {
  const [selectedMatter, setSelectedMatter] = useState(mockMatters[1]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-[1240px] mx-auto pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Matter Intelligence Brief</h1>
          <p className="text-muted-foreground mt-1">AI-generated legal briefing and strategic recommendation engine.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl border-border/50 gap-2">
            <Download className="h-4 w-4" />
            PDF Report
          </Button>
          <Button variant="outline" className="rounded-xl border-border/50 gap-2">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
          <Button 
            className="rounded-xl shadow-lg shadow-primary/20 gap-2 min-w-[160px]"
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Generate Brief
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#161616] border border-[#262626] rounded-3xl p-6">
           <p className="text-[10px] font-bold text-[#52525B] uppercase tracking-widest mb-4">Focus Matter</p>
           <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full justify-between h-12 px-4 rounded-xl border-[#262626] bg-[#0A0A0A] hover:bg-[#1A1A1A] text-white">
                  <div className="flex items-center gap-3 text-left">
                     <div className="h-2 w-2 rounded-full bg-white" />
                     <div>
                        <p className="text-xs font-bold leading-none">{selectedMatter.name}</p>
                        <p className="text-[10px] text-[#71717A] mt-1">{selectedMatter.matter_id}</p>
                     </div>
                  </div>
                  <ChevronDown className="h-4 w-4 text-[#52525B]" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-[calc(100vw-3rem)] md:w-64 bg-[#0F0F0F] border-[#262626] text-white">
                {mockMatters.map(m => (
                  <DropdownMenuItem key={m.id} onClick={() => setSelectedMatter(m)} className="hover:bg-[#1A1A1A]">
                    {m.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
           </DropdownMenu>
        </div>

        <div className="bg-[#161616] border border-[#262626] rounded-3xl p-6">
           <p className="text-[10px] font-bold text-[#52525B] uppercase tracking-widest mb-4">Analysis Coverage</p>
           <div className="space-y-4">
              <div className="flex justify-between items-end mb-1">
                 <span className="text-xs font-bold">Document Ingestion</span>
                 <span className="text-xs font-bold">100%</span>
              </div>
              <Progress value={100} className="h-2 bg-[#0A0A0A]" />
              <div className="flex justify-between items-center text-[10px] text-[#71717A] font-semibold">
                 <span>12/12 Files Analyzed</span>
                 <span>Last scan 2h ago</span>
              </div>
           </div>
        </div>

        <div className="bg-[#161616] border border-[#262626] rounded-3xl p-6">
           <p className="text-[10px] font-bold text-[#52525B] uppercase tracking-widest mb-4">Firm Strategy</p>
           <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                 <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <div>
                 <p className="text-xs font-bold">Complexity Level</p>
                 <Badge variant="secondary" className="mt-1 rounded-md bg-[#1A1A1A] text-white hover:bg-[#262626] border-[#262626]">Tier 2 - Complex</Badge>
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
           {isGenerating ? (
             <div className="space-y-8 animate-pulse">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-64 bg-card/40 border border-border/50 rounded-3xl" />
                ))}
             </div>
           ) : (
             <>
               <div className="p-8 rounded-[40px] bg-gradient-to-br from-white/5 via-[#161616] to-[#0A0A0A] border border-white/10 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-8">
                    <Sparkles className="h-12 w-12 text-white/5 group-hover:text-white/10 transition-all duration-700 -rotate-12" />
                  </div>
                  <Badge variant="default" className="mb-6 rounded-md px-3 font-bold text-[10px] bg-white text-black hover:bg-white/90">AI Strategic Report</Badge>
                  <h2 className="text-4xl font-bold tracking-tight mb-6 text-white">Executive Summary</h2>
                  <p className="text-lg text-[#F4F4F5]/90 leading-relaxed max-w-3xl">
                    Based on the analysis of 12 internal documents and relevant precedents, this matter exhibits a 
                    <span className="text-white font-bold ml-1">74% likelihood</span> of favorable settlement if the primary indemnity risk 
                    is addressed within the next 45 days.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                     <div>
                        <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest mb-2">Core Issue</p>
                        <p className="text-sm font-bold text-[#A1A1AA]">Breach of implementation milestones</p>
                     </div>
                     <div>
                        <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest mb-2">Primary Defense</p>
                        <p className="text-sm font-bold text-[#A1A1AA]">Substantial Performance doctrine</p>
                     </div>
                     <div>
                        <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest mb-2">Strategic Goal</p>
                        <p className="text-sm font-bold text-[#A1A1AA]">Mediation before Q3</p>
                     </div>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {mockInsights.map((insight) => (
                    <IntelligenceCard 
                      key={insight.id}
                      type={insight.type}
                      title={insight.title}
                      content={insight.content}
                      priority={insight.priority}
                      icon={insight.type === 'Risk Area' ? AlertTriangle : insight.type === 'Suggested Argument' ? Scale : Lightbulb}
                    />
                  ))}
                  <IntelligenceCard 
                    type="Timeline"
                    title="Matter Critical Path"
                    content="• Jan 12: Contract Signing\n• Mar 15: Notice of Default\n• May 10: AI Briefing Generated\n• Jun 01: Filing Deadline"
                    priority="High"
                    icon={Clock}
                  />
               </div>
             </>
           )}
        </div>

        <div className="space-y-8">
           <div className="bg-[#161616] border border-[#262626] rounded-3xl overflow-hidden sticky top-24">
              <div className="p-6 border-b border-[#262626] bg-[#0A0A0A]">
                 <h3 className="text-sm font-bold uppercase tracking-widest text-[#52525B] flex items-center justify-between">
                    Strategic Recommendations
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                 </h3>
              </div>
              <div className="p-0">
                 <ScrollArea className="h-[500px]">
                    <div className="p-6 space-y-6">
                       {[
                         { title: "Review Clause 14.b", description: "The limitation of liability is vulnerable under recent state precedents.", status: "Pending", icon: AlertTriangle, color: "text-amber-500" },
                         { title: "Contact Lead dev", description: "Expert testimony required to validate development delays.", status: "Critical", icon: ListRestart, color: "text-white" },
                         { title: "Verify Notice Receipt", description: "Ensure the notice of default was delivered as per Section 22.1.", status: "In Progress", icon: Clock, color: "text-[#71717A]" },
                         { title: "Draft Response", description: "Prepare counter-offer for TechCorp's settlement proposal.", status: "Completed", icon: CheckCircle2, color: "text-emerald-500" },
                       ].map((rec, i) => (
                         <div key={i} className="space-y-2 group cursor-pointer">
                            <div className="flex justify-between items-start">
                               <div className="flex items-center gap-2">
                                  <rec.icon className={cn("h-3.5 w-3.5", rec.color)} />
                                  <h6 className="text-[13px] font-bold group-hover:text-white transition-colors">{rec.title}</h6>
                               </div>
                               <Badge variant="outline" className="text-[9px] py-0 border-[#262626] text-[#71717A]">{rec.status}</Badge>
                            </div>
                            <p className="text-xs text-[#71717A] leading-relaxed pl-5">{rec.description}</p>
                            {i < 3 && <Separator className="mt-4 bg-[#262626]" />}
                         </div>
                       ))}
                    </div>
                 </ScrollArea>
                 <div className="p-6 pt-0 mt-4">
                    <Button className="w-full rounded-xl bg-white text-black hover:bg-white/90 text-sm font-bold shadow-lg h-11">
                       Export Intelligence Kit
                    </Button>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

import { RefreshCw } from 'lucide-react';
