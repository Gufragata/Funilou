import { Quote, QuoteItem, QuoteCalculations, CategorySummary, QuoteStatus } from '../types/quote.types';
import { STRINGS } from '../config/strings';
import { localRepo } from '../lib/storage';

export const quoteService = {
  calculateQuoteTotals(items: QuoteItem[], deposit: number = 0): QuoteCalculations {
    let bodyworkSubtotal = 0;
    let paintSubtotal = 0;
    let partReplacementSubtotal = 0;

    items.forEach(item => {
      const price = Number(item.price) || 0;
      if (item.category === 'bodywork') {
        bodyworkSubtotal += price;
      } else if (item.category === 'paint') {
        paintSubtotal += price;
      } else if (item.category === 'part_replacement') {
        partReplacementSubtotal += price;
      }
    });

    const totalAmount = bodyworkSubtotal + paintSubtotal + partReplacementSubtotal;
    const safeDeposit = Math.min(deposit || 0, totalAmount);
    const balance = Math.max(0, totalAmount - safeDeposit);

    return {
      bodyworkSubtotal,
      paintSubtotal,
      partReplacementSubtotal,
      totalAmount,
      deposit: safeDeposit,
      balance,
    };
  },

  groupItemsByCategory(items: QuoteItem[]): CategorySummary[] {
    const categories: CategorySummary[] = [
      {
        category: 'bodywork',
        label: STRINGS.categories.bodywork,
        subtotal: 0,
        itemCount: 0,
        items: [],
      },
      {
        category: 'paint',
        label: STRINGS.categories.paint,
        subtotal: 0,
        itemCount: 0,
        items: [],
      },
      {
        category: 'part_replacement',
        label: STRINGS.categories.part_replacement,
        subtotal: 0,
        itemCount: 0,
        items: [],
      },
    ];

    items.forEach(item => {
      const target = categories.find(c => c.category === item.category);
      if (target) {
        target.items.push(item);
        target.subtotal += Number(item.price) || 0;
        target.itemCount += 1;
      }
    });

    return categories;
  },

  getNextQuoteNumber(): number {
    const quotes = localRepo.getQuotes();
    if (quotes.length === 0) return 1001;
    const maxNum = Math.max(...quotes.map(q => q.quoteNumber || 0));
    return maxNum + 1;
  },

  saveQuote(quote: Quote): Quote {
    return localRepo.saveQuote(quote);
  },

  updateQuoteStatus(quoteId: string, status: QuoteStatus): Quote | null {
    const quotes = localRepo.getQuotes();
    const target = quotes.find(q => q.id === quoteId);
    if (!target) return null;
    target.status = status;
    target.updatedAt = new Date().toISOString();
    return localRepo.saveQuote(target);
  },

  getQuotes(filterQuery?: string, filterStatus?: QuoteStatus | 'all'): Quote[] {
    let quotes = localRepo.getQuotes();
    if (filterStatus && filterStatus !== 'all') {
      quotes = quotes.filter(q => q.status === filterStatus);
    }
    if (filterQuery) {
      const q = filterQuery.toLowerCase().trim();
      quotes = quotes.filter(item => 
        item.customer.name.toLowerCase().includes(q) ||
        item.customer.cpf.includes(q) ||
        item.vehicle.plate.toLowerCase().includes(q) ||
        item.vehicle.model.toLowerCase().includes(q) ||
        String(item.quoteNumber).includes(q)
      );
    }
    return quotes;
  }
};
