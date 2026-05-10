import { 
  Briefcase, 
  Users, 
  Clock, 
  TrendingUp, 
  FileText, 
  MessageSquare,
  AlertCircle,
  ArrowUpRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { mockMatters, mockChats } from '@/data/mockData';

const StatCard = ({ title, value, icon: Icon, trend, description }: any) => (
  <div className="group bg-[#161616] border border-[#262626] hover:border-[#3F3F46] p-5 rounded-2xl transition-all cursor-pointer shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <h3 className="text-[10px] text-[#52525B] font-bold uppercase tracking-widest">{title}</h3>
      <Icon className="w-4 h-4 text-[#71717A] group-hover:text-white transition-all" />
    </div>
    <div className="text-2xl font-bold mb-1">{value}</div>
    <div className="flex items-center gap-2">
      <span className={cn(
        "text-[10px] font-bold px-1.5 py-0.5 rounded",
        trend.startsWith('+') || trend.includes('%') ? "bg-[#121D1A] text-[#10B981]" : "bg-[#271616] text-[#EF4444]"
      )}>
        {trend}
      </span>
      <span className="text-[10px] text-[#71717A] font-medium uppercase tracking-tight">{description}</span>
    </div>
  </div>
);

import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-8 max-w-[1240px] mx-auto">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Legal Workspace</h1>
          <p className="text-muted-foreground mt-1">Welcome back. You have 3 urgent clause reviews pending.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl border-border/50">Export Report</Button>
          <Button className="rounded-xl shadow-lg shadow-primary/20">Analyze New Matter</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Active Matters" 
          value="12" 
          icon={Briefcase} 
          trend="+2" 
          description="from last month" 
        />
        <StatCard 
          title="Intelligence Chats" 
          value="148" 
          icon={MessageSquare} 
          trend="+24" 
          description="this week" 
        />
        <StatCard 
          title="Billable Target" 
          value="156.5h" 
          icon={Clock} 
          trend="82%" 
          description="of monthly goal" 
        />
        <StatCard 
          title="Efficiency Gain" 
          value="34%" 
          icon={TrendingUp} 
          trend="+12%" 
          description="since migration" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">Recent Matters</h3>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80" onClick={() => navigate('/app/vault')}>
              View All Vaults
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockMatters.slice(0, 4).map((matter) => (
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
        </div>

        <div className="space-y-6">
          <h3 className="text-lg font-bold">Intelligence Feed</h3>
          <Card className="border-border/50 bg-card/60">
            <ScrollArea className="h-[430px]">
              <CardContent className="p-4 space-y-4">
                {[
                  { title: "Indemnity Risk Found", matter: "Hisham v. TechCorp", icon: AlertCircle, color: "text-amber-500", time: "2h ago" },
                  { title: "Drafting Complete", matter: "General Documents", icon: CheckCircle2, color: "text-emerald-500", time: "5h ago" },
                  { title: "Vault Scan Finished", matter: "Marwan Restructuring", icon: FileText, color: "text-primary", time: "1d ago" },
                  { title: "New Argument Strategy", matter: "Simsons Murder Trial", icon: TrendingUp, color: "text-primary", time: "1d ago" },
                  { title: "Missing Document Alert", matter: "Hisham v. TechCorp", icon: AlertCircle, color: "text-amber-500", time: "2d ago" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-3 rounded-xl hover:bg-secondary/50 transition-colors group">
                    <div className={cn("h-8 w-8 rounded-lg bg-background border border-border flex items-center justify-center shrink-0", item.color)}>
                      <item.icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <p className="text-sm font-bold group-hover:text-primary transition-colors">{item.title}</p>
                        <span className="text-[10px] text-muted-foreground font-medium uppercase">{item.time}</span>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{item.matter}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </ScrollArea>
          </Card>
          <Button variant="outline" className="w-full text-xs font-bold uppercase tracking-widest bg-secondary/30 border-border/50 h-10 hover:bg-secondary/60">
            Show More Alerts
          </Button>
        </div>
      </div>
    </div>
  );
}

import { CheckCircle2 } from 'lucide-react';
