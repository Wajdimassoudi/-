import React from 'react';
import * as Icons from 'lucide-react';
import { Tool } from '../types';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

interface ToolCardProps {
  tool: Tool;
  language: 'en' | 'ar';
  onClick: () => void;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool, language, onClick }) => {
  const IconComponent = (Icons as any)[tool.icon] || Icons.HelpCircle;

  return (
    <motion.div
      whileHover={{ scale: 1.02, translateY: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "group relative bg-[#151619] border border-white/10 rounded-xl p-5 cursor-pointer transition-all hover:border-orange-500/50 hover:shadow-[0_0_20px_rgba(242,125,38,0.1)]",
        language === 'ar' ? "text-right" : "text-left"
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-orange-500/10 rounded-lg group-hover:bg-orange-500/20 transition-colors">
          <IconComponent className="w-6 h-6 text-orange-500" />
        </div>
        <div className="text-[10px] font-mono uppercase tracking-wider text-white/30 group-hover:text-orange-500/50">
          {tool.category}
        </div>
      </div>
      
      <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-orange-500 transition-colors">
        {language === 'ar' ? tool.arabicName : tool.name}
      </h3>
      
      <p className="text-white/50 text-sm line-clamp-2">
        {language === 'ar' ? tool.arabicDescription : tool.description}
      </p>

      <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
        <span className="text-[10px] font-mono text-white/20 truncate max-w-[150px]">
          {tool.url.replace('https://', '')}
        </span>
        <Icons.ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-orange-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
      </div>
    </motion.div>
  );
};
