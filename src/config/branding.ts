/**
 * Centralized Branding & Application Identity Configuration
 * Keep all app names, slogans, and default system identifiers here
 * so rebranding or adapting to other verticals requires no deep code changes.
 */

export const BRANDING = {
  APP_NAME: 'Funilou',
  APP_TAGLINE: 'Vistoria e orçamento para oficinas',
  APP_DISCRETE_FOOTER: 'Gerado via Funilou — Sistema de Vistoria e Orçamento',
  VERSION: '1.0.0',
  DEFAULT_SHOP_NAME: 'Auto Mecânica & Funilaria Modelo',
  DEFAULT_RESPONSIBLE: 'Técnico Responsável',
} as const;

export type BrandingConfig = typeof BRANDING;
