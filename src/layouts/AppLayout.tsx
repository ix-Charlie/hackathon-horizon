import { Outlet } from 'react-router-dom';
import { Sidebar } from '@/components/Sidebar';
import { Topbar } from '@/components/Topbar';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';

export const AppLayout = () => {
  const location = useLocation();

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col relative overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-auto bg-background p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
        
        {/* Status Bar */}
        <footer className="h-10 bg-[#0F0F0F] border-t border-[#262626] px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></div>
              <span className="text-[10px] text-[#71717A] uppercase font-bold tracking-widest">AI Core Online</span>
            </div>
            <div className="h-4 w-[1px] bg-[#262626]"></div>
            <span className="text-[10px] text-[#71717A] uppercase font-bold tracking-widest">Vault Sync Complete</span>
          </div>
          <div className="text-[10px] text-[#52525B] uppercase font-bold tracking-widest">V1.0.4-BETA // Horizon OS</div>
        </footer>
      </div>
    </div>
  );
};
