/**
 * Vehicle, Views, Parts, and Damage Types
 */

export type CarViewType = 'front' | 'rear' | 'side_left' | 'side_right' | 'top' | 'structure';

export type DamageActionType = 
  | 'replace'   // Troca
  | 'dent'      // Amassado
  | 'scratch'   // Riscado
  | 'broken'    // Quebrado
  | 'missing'   // Faltante
  | 'crack'     // Trincado
  | 'paint';    // Pintura

export type DamageCategoryId = 
  | 'bodywork'          // Funilaria
  | 'paint'             // Pintura
  | 'part_replacement'; // Troca de peças

export interface DamageActionMeta {
  type: DamageActionType;
  label: string;
  defaultCategory: DamageCategoryId;
  color: string;
  bgColor: string;
  borderColor: string;
  iconName: string;
}

export const DAMAGE_ACTIONS_META: Record<DamageActionType, DamageActionMeta> = {
  replace: {
    type: 'replace',
    label: 'Troca',
    defaultCategory: 'part_replacement',
    color: '#ef4444',
    bgColor: 'bg-red-500/20 text-red-300',
    borderColor: 'border-red-500',
    iconName: 'RefreshCw',
  },
  dent: {
    type: 'dent',
    label: 'Amassado',
    defaultCategory: 'bodywork',
    color: '#f59e0b',
    bgColor: 'bg-amber-500/20 text-amber-300',
    borderColor: 'border-amber-500',
    iconName: 'CircleDot',
  },
  scratch: {
    type: 'scratch',
    label: 'Riscado',
    defaultCategory: 'paint',
    color: '#06b6d4',
    bgColor: 'bg-cyan-500/20 text-cyan-300',
    borderColor: 'border-cyan-500',
    iconName: 'Slash',
  },
  broken: {
    type: 'broken',
    label: 'Quebrado',
    defaultCategory: 'part_replacement',
    color: '#a855f7',
    bgColor: 'bg-purple-500/20 text-purple-300',
    borderColor: 'border-purple-500',
    iconName: 'Zap',
  },
  missing: {
    type: 'missing',
    label: 'Faltante',
    defaultCategory: 'part_replacement',
    color: '#9ca3af',
    bgColor: 'bg-slate-700/60 text-slate-300',
    borderColor: 'border-slate-500',
    iconName: 'HelpCircle',
  },
  crack: {
    type: 'crack',
    label: 'Trincado',
    defaultCategory: 'bodywork',
    color: '#f97316',
    bgColor: 'bg-orange-500/20 text-orange-300',
    borderColor: 'border-orange-500',
    iconName: 'Activity',
  },
  paint: {
    type: 'paint',
    label: 'Pintura',
    defaultCategory: 'paint',
    color: '#10b981',
    bgColor: 'bg-emerald-500/20 text-emerald-300',
    borderColor: 'border-emerald-500',
    iconName: 'Paintbrush',
  },
};

export type PartKey = 
  // External
  | 'hood'
  | 'front_bumper'
  | 'rear_bumper'
  | 'trunk_lid'
  | 'roof'
  | 'fender_fl'
  | 'fender_fr'
  | 'fender_rl'
  | 'fender_rr'
  | 'door_fl'
  | 'door_fr'
  | 'door_rl'
  | 'door_rr'
  | 'mirror_l'
  | 'mirror_r'
  | 'side_panel_l'
  | 'side_panel_r'
  // Structural
  | 'floor_pan'
  | 'rocker_panel_l'
  | 'rocker_panel_r'
  | 'spare_tire_well'
  | 'side_member_l'
  | 'side_member_r'
  | 'front_bulkhead'
  | 'rear_bulkhead'
  | 'pillar_base_l'
  | 'pillar_base_r';

export interface PartDefinition {
  key: PartKey;
  label: string;
  isStructural: boolean;
  views: CarViewType[];
}

export const CAR_PARTS_CATALOG: Record<PartKey, PartDefinition> = {
  // External parts
  hood: { key: 'hood', label: 'Capô', isStructural: false, views: ['front', 'top'] },
  front_bumper: { key: 'front_bumper', label: 'Para-choque dianteiro', isStructural: false, views: ['front', 'side_left', 'side_right'] },
  rear_bumper: { key: 'rear_bumper', label: 'Para-choque traseiro', isStructural: false, views: ['rear', 'side_left', 'side_right'] },
  trunk_lid: { key: 'trunk_lid', label: 'Tampa do porta-malas', isStructural: false, views: ['rear', 'top'] },
  roof: { key: 'roof', label: 'Teto', isStructural: false, views: ['top'] },
  fender_fl: { key: 'fender_fl', label: 'Paralama dianteiro esquerdo', isStructural: false, views: ['side_left', 'front'] },
  fender_fr: { key: 'fender_fr', label: 'Paralama dianteiro direito', isStructural: false, views: ['side_right', 'front'] },
  fender_rl: { key: 'fender_rl', label: 'Paralama traseiro esquerdo', isStructural: false, views: ['side_left', 'rear'] },
  fender_rr: { key: 'fender_rr', label: 'Paralama traseiro direito', isStructural: false, views: ['side_right', 'rear'] },
  door_fl: { key: 'door_fl', label: 'Porta dianteira esquerda', isStructural: false, views: ['side_left'] },
  door_fr: { key: 'door_fr', label: 'Porta dianteira direita', isStructural: false, views: ['side_right'] },
  door_rl: { key: 'door_rl', label: 'Porta traseira esquerda', isStructural: false, views: ['side_left'] },
  door_rr: { key: 'door_rr', label: 'Porta traseira direita', isStructural: false, views: ['side_right'] },
  mirror_l: { key: 'mirror_l', label: 'Retrovisor esquerdo', isStructural: false, views: ['side_left', 'front'] },
  mirror_r: { key: 'mirror_r', label: 'Retrovisor direito', isStructural: false, views: ['side_right', 'front'] },
  side_panel_l: { key: 'side_panel_l', label: 'Lateral traseira esquerda', isStructural: false, views: ['side_left'] },
  side_panel_r: { key: 'side_panel_r', label: 'Lateral traseira direita', isStructural: false, views: ['side_right'] },

  // Structural parts (non-visible on external car body)
  floor_pan: { key: 'floor_pan', label: 'Assoalho', isStructural: true, views: ['structure'] },
  rocker_panel_l: { key: 'rocker_panel_l', label: 'Caixa de ar esquerda', isStructural: true, views: ['structure'] },
  rocker_panel_r: { key: 'rocker_panel_r', label: 'Caixa de ar direita', isStructural: true, views: ['structure'] },
  spare_tire_well: { key: 'spare_tire_well', label: 'Caixa de estepe', isStructural: true, views: ['structure'] },
  side_member_l: { key: 'side_member_l', label: 'Longarina esquerda', isStructural: true, views: ['structure'] },
  side_member_r: { key: 'side_member_r', label: 'Longarina direita', isStructural: true, views: ['structure'] },
  front_bulkhead: { key: 'front_bulkhead', label: 'Painel dianteiro', isStructural: true, views: ['structure'] },
  rear_bulkhead: { key: 'rear_bulkhead', label: 'Painel traseiro', isStructural: true, views: ['structure'] },
  pillar_base_l: { key: 'pillar_base_l', label: 'Pé de coluna esquerdo', isStructural: true, views: ['structure'] },
  pillar_base_r: { key: 'pillar_base_r', label: 'Pé de coluna direito', isStructural: true, views: ['structure'] },
};
