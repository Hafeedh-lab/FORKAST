import Papa from 'papaparse';

export interface ParsedMenuItem {
  name: string;
  price?: number;
  category?: string;
  description?: string;
  cogs?: number;
}

export interface ParseResult {
  items: ParsedMenuItem[];
  confidence: number;
  errors: string[];
  warnings: string[];
}

export async function parseCSV(csvContent: string): Promise<ParseResult> {
  return new Promise((resolve) => {
    Papa.parse(csvContent, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const items: ParsedMenuItem[] = [];
        const errors: string[] = [];
        const warnings: string[] = [];
        let totalRows = 0;
        let successfulRows = 0;

        (results.data as Papa.ParseResult<Record<string, unknown>>['data']).forEach((row, index) => {
          totalRows += 1;
          const typedRow = row as Record<string, string>;
          const name = findValue(typedRow, ['name', 'item', 'item_name', 'menu_item', 'dish']);

          if (!name) {
            errors.push(`Row ${index + 1}: Missing item name`);
            return;
          }

          const priceStr = findValue(typedRow, ['price', 'cost', 'amount', 'menu_price']);
          const price = priceStr ? parsePrice(priceStr) : undefined;
          if (price == null) {
            warnings.push(`Row ${index + 1}: ${name} is missing price data`);
          }

          const category = findValue(typedRow, ['category', 'type', 'section', 'menu_section']) ?? 'Uncategorized';
          const description = findValue(typedRow, ['description', 'desc', 'details']);
          const cogsStr = findValue(typedRow, ['cogs', 'food_cost', 'cost_of_goods']);
          const cogs = cogsStr ? Number.parseFloat(cogsStr.replace(/[^0-9.]/g, '')) : undefined;

          items.push({
            name,
            price,
            category,
            description,
            cogs,
          });
          successfulRows += 1;
        });

        const confidence = totalRows === 0 ? 0 : successfulRows / totalRows;

        resolve({
          items,
          confidence,
          errors,
          warnings,
        });
      },
      error: (error) => {
        resolve({
          items: [],
          confidence: 0,
          errors: [`Parse error: ${error.message}`],
          warnings: [],
        });
      },
    });
  });
}

function findValue(row: Record<string, string>, keys: string[]): string | undefined {
  for (const key of keys) {
    const value = row[key] ?? row[key.toUpperCase()] ?? row[key.toLowerCase()];
    if (value && typeof value === 'string' && value.trim()) {
      return value.trim();
    }
  }
  return undefined;
}

function parsePrice(value: string): number | undefined {
  const cleaned = value.replace(/[$€£¥,]/g, '');
  const parsed = Number.parseFloat(cleaned);
  if (Number.isNaN(parsed) || parsed <= 0) {
    return undefined;
  }
  return parsed;
}
