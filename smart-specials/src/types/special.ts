export interface SpecialComponent {
  item: string;
  qty: number;
  cogs: number;
}

export interface GeneratedSpecial {
  templateId: string;
  name: string;
  description: string;
  components: SpecialComponent[];
  suggestedPrice: number;
  margin: number;
  marginPct: number;
  profitPerOrder: number;
  bestTime: string;
  rationale: string[];
  upsellItems: string[];
  confidence: number;
}

export interface GenerationInput {
  cuisine: string;
  goal: 'clear_inventory' | 'drive_traffic' | 'boost_margin' | 'increase_ticket';
  timeSlot: 'today_lunch' | 'today_dinner' | 'tomorrow' | 'weekend' | 'next_week';
  ingredients?: string[];
  targetMargin?: 'premium' | 'standard' | 'volume';
  style: 'bold' | 'comfort' | 'premium' | 'playful';
  sessionId?: string;
}
