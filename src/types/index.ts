export interface NavItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly active?: boolean;
}

export interface FeatureCard {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: string;
  readonly accent: "electric" | "purple" | "gold";
}

export interface StatItem {
  readonly id: string;
  readonly label: string;
  readonly suffix: string;
  readonly target: number;
  readonly prefix?: string;
}

export interface Partner {
  readonly id: string;
  readonly name: string;
  readonly logo?: string;
}

export interface ChatMessage {
  readonly id: string;
  readonly role: "user" | "assistant";
  readonly content: string;
  readonly timestamp: Date;
}

export interface StitchAIConfig {
  readonly apiEndpoint: string;
  readonly model: string;
  readonly maxTokens: number;
}

export interface SocialLink {
  readonly platform: string;
  readonly url: string;
  readonly icon: string;
}

export interface FooterColumn {
  readonly title: string;
  readonly items: readonly string[];
}
