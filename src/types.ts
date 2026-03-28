export interface Tool {
  id: string;
  name: string;
  arabicName: string;
  url: string;
  category: ToolCategory;
  description: string;
  arabicDescription: string;
  icon: string;
}

export type ToolCategory = 
  | 'Writing' 
  | 'Design' 
  | 'Media' 
  | 'Education' 
  | 'Productivity' 
  | 'Development' 
  | 'Health' 
  | 'Search' 
  | 'Business';

export interface ApiKeys {
  [toolId: string]: string;
}

export interface UserSettings {
  language: 'en' | 'ar';
  apiKeys: ApiKeys;
}
