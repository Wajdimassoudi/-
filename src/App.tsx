import React, { useState, useEffect } from 'react';
import { IntroAnimation } from './components/IntroAnimation';
import { ToolCard } from './components/ToolCard';
import { Settings } from './components/Settings';
import { ChatInterface } from './components/ChatInterface';
import { TOOLS } from './constants';
import { UserSettings, ToolCategory } from './types';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Settings as SettingsIcon, 
  Search, 
  Filter,
  Menu,
  X,
  Globe,
  Bot
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from './lib/utils';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [currentView, setCurrentView] = useState<'dashboard' | 'chat' | 'settings'>('dashboard');
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [settings, setSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem('al-muhtaref-settings');
    return saved ? JSON.parse(saved) : {
      language: 'en',
      apiKeys: {}
    };
  });

  useEffect(() => {
    localStorage.setItem('al-muhtaref-settings', JSON.stringify(settings));
    document.documentElement.dir = settings.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = settings.language;
  }, [settings]);

  const filteredTools = TOOLS.filter(tool => {
    const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
    const matchesSearch = (settings.language === 'ar' ? tool.arabicName : tool.name)
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories: (ToolCategory | 'All')[] = ['All', 'Writing', 'Design', 'Media', 'Education', 'Productivity', 'Development', 'Health', 'Search', 'Business'];

  if (showIntro) {
    return <IntroAnimation onComplete={() => setShowIntro(false)} />;
  }

  return (
    <div className={cn(
      "flex h-screen bg-[#0a0a0a] overflow-hidden font-sans",
      settings.language === 'ar' ? "flex-row-reverse" : "flex-row"
    )}>
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="h-full bg-[#151619] border-r border-white/10 flex flex-col shrink-0 relative z-40"
      >
        <div className="p-6 flex items-center gap-3 border-b border-white/5">
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(242,125,38,0.2)]">
            <Bot className="text-white w-6 h-6" />
          </div>
          {isSidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="overflow-hidden whitespace-nowrap"
            >
              <h1 className="text-white font-bold text-lg tracking-tight">Al-Muhtaref</h1>
              <p className="text-orange-500 text-[10px] uppercase tracking-widest font-mono">Professional AI</p>
            </motion.div>
          )}
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto custom-scrollbar">
          <NavItem
            icon={<LayoutDashboard />}
            label={settings.language === 'ar' ? 'لوحة التحكم' : 'Dashboard'}
            active={currentView === 'dashboard'}
            onClick={() => setCurrentView('dashboard')}
            collapsed={!isSidebarOpen}
            language={settings.language}
          />
          <NavItem
            icon={<MessageSquare />}
            label={settings.language === 'ar' ? 'المساعد الذكي' : 'AI Assistant'}
            active={currentView === 'chat'}
            onClick={() => setCurrentView('chat')}
            collapsed={!isSidebarOpen}
            language={settings.language}
          />
          <div className="pt-4 pb-2">
            <div className={cn(
              "text-[10px] font-mono text-white/20 uppercase tracking-widest px-4 mb-2",
              !isSidebarOpen && "hidden"
            )}>
              {settings.language === 'ar' ? 'الفئات' : 'Categories'}
            </div>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setCurrentView('dashboard');
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-all",
                  selectedCategory === cat && currentView === 'dashboard'
                    ? "bg-orange-500/10 text-orange-500" 
                    : "text-white/40 hover:text-white hover:bg-white/5",
                  !isSidebarOpen && "justify-center px-0"
                )}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                {isSidebarOpen && <span>{cat}</span>}
              </button>
            ))}
          </div>
        </nav>

        <div className="p-4 border-t border-white/5">
          <NavItem
            icon={<SettingsIcon />}
            label={settings.language === 'ar' ? 'الإعدادات' : 'Settings'}
            active={currentView === 'settings'}
            onClick={() => setCurrentView('settings')}
            collapsed={!isSidebarOpen}
            language={settings.language}
          />
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full mt-2 flex items-center justify-center p-2 text-white/20 hover:text-white transition-colors"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none glow-effect" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-500/5 rounded-full blur-[100px] pointer-events-none glow-effect" />

        {/* Header */}
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-8 bg-black/20 backdrop-blur-md z-30">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            {currentView === 'dashboard' && (
              <div className="relative w-full group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-orange-500 transition-colors" />
                <input
                  type="text"
                  placeholder={settings.language === 'ar' ? 'ابحث عن أداة...' : 'Search for a tool...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-orange-500/50 transition-all"
                />
              </div>
            )}
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-xs text-white/40 font-mono uppercase tracking-tighter">System Status</span>
              <span className="text-[10px] text-green-500 font-bold uppercase">Operational</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <Globe className="w-5 h-5 text-white/40" />
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar relative z-20">
          <AnimatePresence mode="wait">
            {currentView === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-8"
              >
                <div className="mb-8">
                  <h2 className="text-4xl font-bold text-white tracking-tight">
                    {settings.language === 'ar' ? 'لوحة الأدوات' : 'Tool Dashboard'}
                  </h2>
                  <p className="text-white/40 mt-2 text-lg">
                    {settings.language === 'ar' 
                      ? `استكشف ${TOOLS.length} أداة ذكاء اصطناعي احترافية.` 
                      : `Explore ${TOOLS.length} professional AI tools at your fingertips.`}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredTools.map(tool => (
                    <ToolCard
                      key={tool.id}
                      tool={tool}
                      language={settings.language}
                      onClick={() => window.open(tool.url, '_blank')}
                    />
                  ))}
                </div>
                
                {filteredTools.length === 0 && (
                  <div className="text-center py-20">
                    <Filter className="w-12 h-12 text-white/10 mx-auto mb-4" />
                    <p className="text-white/30">
                      {settings.language === 'ar' ? 'لم يتم العثور على أدوات تطابق بحثك.' : 'No tools found matching your search.'}
                    </p>
                  </div>
                )}
              </motion.div>
            )}

            {currentView === 'chat' && (
              <motion.div
                key="chat"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="h-full"
              >
                <ChatInterface language={settings.language} />
              </motion.div>
            )}

            {currentView === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-8"
              >
                <Settings
                  settings={settings}
                  onUpdate={setSettings}
                  language={settings.language}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  collapsed: boolean;
  language: 'en' | 'ar';
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick, collapsed, language }) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group",
      active 
        ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" 
        : "text-white/40 hover:text-white hover:bg-white/5",
      collapsed && "justify-center px-0",
      language === 'ar' && "flex-row-reverse"
    )}
  >
    <div className={cn(
      "shrink-0 transition-transform group-hover:scale-110",
      active ? "text-white" : "text-white/40 group-hover:text-orange-500"
    )}>
      {React.cloneElement(icon as React.ReactElement, { size: 20 })}
    </div>
    {!collapsed && (
      <span className="font-medium text-sm whitespace-nowrap overflow-hidden text-ellipsis">
        {label}
      </span>
    )}
  </button>
);
