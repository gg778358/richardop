export interface StatItem {
  id: string;
  label: string;
  value: number;
  iconName: string;
}

export interface SocialLink {
  id: string;
  name: string;
  subtitle: string;
  url: string;
  iconName: 'discord' | 'mail' | 'instagram' | 'github';
  colorClass: string;
  borderColorClass: string;
}

export interface BotSubStat {
  id: string;
  label: string;
  value: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  views: string;
  likes: number;
  url: string;
}

export interface GiftItem {
  id: string;
  title: string;
  description: string;
  code: string;
}
