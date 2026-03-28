import React from 'react';
import { UserSettings } from '../types';
import { TOOLS } from '../constants';
import { motion } from 'framer-motion';
import { Save, Key, Globe, LayoutGrid } from 'lucide-react';
import { cn } from '../lib/utils';

interface SettingsProps {
  settings: UserSettings;
  onUpdate: (settings: UserSettings) => void;
  language: 'en' | 'ar';
}

export const Settings: React.FC<SettingsProps> = ({ settings, onUpdate, language }) => {
  const handleApiKeyChange = (toolId: string, value: string) => {
    onUpdate({
      ...settings,
      apiKeys: {
        ...settings.apiKeys,
        [toolId]: value
      }
    });
  };

  const toggleLanguage = () => {
    onUpdate({
      ...settings,
      language: settings.language === 'en' ? 'ar' : 'en'
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <h2 className="text-3xl font-bold text-white">
            {language === 'ar' ? 'الإعدادات' : 'Settings'}
          </h2>
          <p className="text-white/50 mt-1">
            {language === 'ar' ? 'إدارة مفاتيح API وتفضيلات المنصة' : 'Manage your API keys and platform preferences'}
          </p>
        </div>
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors text-white"
        >
          <Globe className="w-4 h-4" />
          {settings.language === 'en' ? 'العربية' : 'English'}
        </button>
      </div>

      <div className="grid gap-6">
        <section className="bg-[#151619] border border-white/10 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Key className="w-6 h-6 text-orange-500" />
            <h3 className="text-xl font-semibold text-white">
              {language === 'ar' ? 'مفاتيح API' : 'API Keys'}
            </h3>
          </div>
          
          <div className="grid gap-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            {TOOLS.map(tool => (
              <div key={tool.id} className="flex flex-col md:flex-row md:items-center gap-4 p-4 bg-black/20 rounded-lg border border-white/5">
                <div className="flex-1">
                  <div className="text-white font-medium">{language === 'ar' ? tool.arabicName : tool.name}</div>
                  <div className="text-xs text-white/30 font-mono">{tool.id}</div>
                </div>
                <input
                  type="password"
                  placeholder={language === 'ar' ? 'أدخل مفتاح API هنا...' : 'Enter API key here...'}
                  value={settings.apiKeys[tool.id] || ''}
                  onChange={(e) => handleApiKeyChange(tool.id, e.target.value)}
                  className="flex-[2] bg-black/40 border border-white/10 rounded-md px-4 py-2 text-white text-sm focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#151619] border border-white/10 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <LayoutGrid className="w-6 h-6 text-orange-500" />
            <h3 className="text-xl font-semibold text-white">
              {language === 'ar' ? 'تفضيلات الواجهة' : 'Interface Preferences'}
            </h3>
          </div>
          <div className="text-white/50 text-sm">
            {language === 'ar' ? 'يتم حفظ جميع التغييرات تلقائياً في المتصفح.' : 'All changes are automatically saved to your browser.'}
          </div>
        </section>
      </div>
    </div>
  );
};
