export interface MenuItem {
  id: string;
  name: string;
  category?: string;
  price?: number;
  description?: string;
  portionSize?: string;
  estimatedCogs?: number;
  cogsConfidence?: number;
  popularityTier?: number;
}

export interface ParsedMenuData {
  items: MenuItem[];
  confidence: number;
  errors: string[];
  warnings: string[];
}
