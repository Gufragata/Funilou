import { PartKey, DamageActionType } from '../../types/vehicle.types';

export interface CarPartConfig {
  key: PartKey;
  name: string;
  views: ('front' | 'side_right' | 'rear' | 'side_left' | 'top' | 'structure')[];
  isStructural: boolean;
  category: 'exterior' | 'structural';
}

export interface PartMarking {
  partKey: PartKey;
  partName: string;
  description: string; // "O que aconteceu / o que precisa ser feito"
  quickActions: DamageActionType[]; // Troca, Amassado, Riscado, Quebrado, Faltante, Trincado, Pintura
  price?: number;
  photos: string[];
  updatedAt: string;
}

export const PARTS_CONFIG: Record<PartKey, CarPartConfig> = {
  // --- EXTERNAL PARTS ---
  hood: {
    key: 'hood',
    name: 'Capô',
    views: ['front', 'top'],
    isStructural: false,
    category: 'exterior',
  },
  front_bumper: {
    key: 'front_bumper',
    name: 'Para-choque dianteiro',
    views: ['front', 'side_left', 'side_right', 'top'],
    isStructural: false,
    category: 'exterior',
  },
  rear_bumper: {
    key: 'rear_bumper',
    name: 'Para-choque traseiro',
    views: ['rear', 'side_left', 'side_right', 'top'],
    isStructural: false,
    category: 'exterior',
  },
  trunk_lid: {
    key: 'trunk_lid',
    name: 'Tampa do porta-malas',
    views: ['rear', 'top'],
    isStructural: false,
    category: 'exterior',
  },
  roof: {
    key: 'roof',
    name: 'Teto',
    views: ['front', 'rear', 'side_left', 'side_right', 'top'],
    isStructural: false,
    category: 'exterior',
  },
  fender_fl: {
    key: 'fender_fl',
    name: 'Paralama dianteiro esquerdo',
    views: ['front', 'side_left', 'top'],
    isStructural: false,
    category: 'exterior',
  },
  fender_fr: {
    key: 'fender_fr',
    name: 'Paralama dianteiro direito',
    views: ['front', 'side_right', 'top'],
    isStructural: false,
    category: 'exterior',
  },
  fender_rl: {
    key: 'fender_rl',
    name: 'Paralama traseiro esquerdo',
    views: ['rear', 'side_left', 'top'],
    isStructural: false,
    category: 'exterior',
  },
  fender_rr: {
    key: 'fender_rr',
    name: 'Paralama traseiro direito',
    views: ['rear', 'side_right', 'top'],
    isStructural: false,
    category: 'exterior',
  },
  door_fl: {
    key: 'door_fl',
    name: 'Porta dianteira esquerda',
    views: ['side_left'],
    isStructural: false,
    category: 'exterior',
  },
  door_fr: {
    key: 'door_fr',
    name: 'Porta dianteira direita',
    views: ['side_right'],
    isStructural: false,
    category: 'exterior',
  },
  door_rl: {
    key: 'door_rl',
    name: 'Porta traseira esquerda',
    views: ['side_left'],
    isStructural: false,
    category: 'exterior',
  },
  door_rr: {
    key: 'door_rr',
    name: 'Porta traseira direita',
    views: ['side_right'],
    isStructural: false,
    category: 'exterior',
  },
  mirror_l: {
    key: 'mirror_l',
    name: 'Retrovisor esquerdo',
    views: ['front', 'rear', 'side_left', 'top'],
    isStructural: false,
    category: 'exterior',
  },
  mirror_r: {
    key: 'mirror_r',
    name: 'Retrovisor direito',
    views: ['front', 'rear', 'side_right', 'top'],
    isStructural: false,
    category: 'exterior',
  },
  side_panel_l: {
    key: 'side_panel_l',
    name: 'Lateral traseira / Coluna esquerda',
    views: ['side_left'],
    isStructural: false,
    category: 'exterior',
  },
  side_panel_r: {
    key: 'side_panel_r',
    name: 'Lateral traseira / Coluna direita',
    views: ['side_right'],
    isStructural: false,
    category: 'exterior',
  },

  // --- STRUCTURAL PARTS ---
  floor_pan: {
    key: 'floor_pan',
    name: 'Assoalho',
    views: ['structure'],
    isStructural: true,
    category: 'structural',
  },
  rocker_panel_l: {
    key: 'rocker_panel_l',
    name: 'Caixa de ar esquerda',
    views: ['structure'],
    isStructural: true,
    category: 'structural',
  },
  rocker_panel_r: {
    key: 'rocker_panel_r',
    name: 'Caixa de ar direita',
    views: ['structure'],
    isStructural: true,
    category: 'structural',
  },
  spare_tire_well: {
    key: 'spare_tire_well',
    name: 'Caixa de estepe',
    views: ['structure'],
    isStructural: true,
    category: 'structural',
  },
  side_member_l: {
    key: 'side_member_l',
    name: 'Longarina esquerda',
    views: ['structure'],
    isStructural: true,
    category: 'structural',
  },
  side_member_r: {
    key: 'side_member_r',
    name: 'Longarina direita',
    views: ['structure'],
    isStructural: true,
    category: 'structural',
  },
  front_bulkhead: {
    key: 'front_bulkhead',
    name: 'Painel dianteiro',
    views: ['structure'],
    isStructural: true,
    category: 'structural',
  },
  rear_bulkhead: {
    key: 'rear_bulkhead',
    name: 'Painel traseiro',
    views: ['structure'],
    isStructural: true,
    category: 'structural',
  },
  pillar_base_l: {
    key: 'pillar_base_l',
    name: 'Pé de coluna esquerdo',
    views: ['structure'],
    isStructural: true,
    category: 'structural',
  },
  pillar_base_r: {
    key: 'pillar_base_r',
    name: 'Pé de coluna direito',
    views: ['structure'],
    isStructural: true,
    category: 'structural',
  },
};

export const QUICK_DAMAGE_ACTIONS: { type: DamageActionType; label: string; color: string; badgeBg: string }[] = [
  { type: 'replace', label: 'Troca', color: '#ef4444', badgeBg: 'bg-red-500/20 text-red-300 border-red-500/40' },
  { type: 'dent', label: 'Amassado', color: '#f59e0b', badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
  { type: 'scratch', label: 'Riscado', color: '#06b6d4', badgeBg: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' },
  { type: 'broken', label: 'Quebrado', color: '#a855f7', badgeBg: 'bg-purple-500/20 text-purple-300 border-purple-500/40' },
  { type: 'missing', label: 'Faltante', color: '#9ca3af', badgeBg: 'bg-slate-700 text-slate-300 border-slate-600' },
  { type: 'crack', label: 'Trincado', color: '#f97316', badgeBg: 'bg-orange-500/20 text-orange-300 border-orange-500/40' },
  { type: 'paint', label: 'Pintura', color: '#10b981', badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
];
