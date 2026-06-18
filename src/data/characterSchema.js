export function createEmptyCharacter() {
  return {
    name: '',
    level: 1,
    attributes: {
      fuerza: 0,
      velocidad: 0,
      intelecto: 0,
      voluntad: 0,
      discernimiento: 0,
      presencia: 0,
    },
    stats: {
      health: { current: 0, max: 0 },
      concentration: { current: 0, max: 0 },
      movement: 6,
      recoveryDice: '1d8',
      sensoryRange: 6,
    },
    skills: {
      agilidad: 0,
      armamento_ligero: 0,
      armamento_pesado: 0,
      atletismo: 0,
      hurto: 0,
      sigilo: 0,
      deduccion: 0,
      disciplina: 0,
      intimidacion: 0,
      manufactura: 0,
      medicina: 0,
      saber: 0,
      engano: 0,
      liderazgo: 0,
      percepcion: 0,
      persuasion: 0,
      supervivencia: 0,
    },
    skillBonuses: {},
    talents: [],
    weapons: [],
    inventory: {
      marcos: 0,
      items: [],
    },
    background: {
      purpose: '',
      obstacle: '',
      goals: [],
    },
    changeLog: [],
  }
}

export const GROUPS = {
  fisico: {
    name: 'Físico',
    attrs: ['fuerza', 'velocidad'],
  },
  cognitivo: {
    name: 'Cognitivo',
    attrs: ['intelecto', 'voluntad'],
  },
  espiritual: {
    name: 'Espiritual',
    attrs: ['discernimiento', 'presencia'],
  },
}

export const ATTRIBUTE_NAMES = {
  fuerza: 'Fuerza',
  velocidad: 'Velocidad',
  intelecto: 'Intelecto',
  voluntad: 'Voluntad',
  discernimiento: 'Discernimiento',
  presencia: 'Presencia',
}

export const SKILLS = [
  { key: 'agilidad', name: 'Agilidad', attr: 'velocidad', group: 'fisico' },
  { key: 'armamento_ligero', name: 'Armamento ligero', attr: 'velocidad', group: 'fisico' },
  { key: 'armamento_pesado', name: 'Armamento pesado', attr: 'fuerza', group: 'fisico' },
  { key: 'atletismo', name: 'Atletismo', attr: 'fuerza', group: 'fisico' },
  { key: 'hurto', name: 'Hurto', attr: 'velocidad', group: 'fisico' },
  { key: 'sigilo', name: 'Sigilo', attr: 'velocidad', group: 'fisico' },
  { key: 'deduccion', name: 'Deducción', attr: 'intelecto', group: 'cognitivo' },
  { key: 'disciplina', name: 'Disciplina', attr: 'voluntad', group: 'cognitivo' },
  { key: 'intimidacion', name: 'Intimidación', attr: 'voluntad', group: 'cognitivo' },
  { key: 'manufactura', name: 'Manufactura', attr: 'intelecto', group: 'cognitivo' },
  { key: 'medicina', name: 'Medicina', attr: 'intelecto', group: 'cognitivo' },
  { key: 'saber', name: 'Saber', attr: 'intelecto', group: 'cognitivo' },
  { key: 'engano', name: 'Engaño', attr: 'presencia', group: 'espiritual' },
  { key: 'liderazgo', name: 'Liderazgo', attr: 'presencia', group: 'espiritual' },
  { key: 'percepcion', name: 'Percepción', attr: 'discernimiento', group: 'espiritual' },
  { key: 'persuasion', name: 'Persuasión', attr: 'presencia', group: 'espiritual' },
  { key: 'supervivencia', name: 'Supervivencia', attr: 'discernimiento', group: 'espiritual' },
]

export const SKILLS_BY_GROUP = {
  fisico: SKILLS.filter(s => s.group === 'fisico'),
  cognitivo: SKILLS.filter(s => s.group === 'cognitivo'),
  espiritual: SKILLS.filter(s => s.group === 'espiritual'),
}

export const RECOVERY_DICE_OPTIONS = [
  '1d4', '1d6', '1d8', '1d10', '1d12', '1d20',
]

export const GROUP_NAMES = {
  fisico: 'Físico',
  cognitivo: 'Cognitivo',
  espiritual: 'Espiritual',
}

export const DAMAGE_TYPES = [
  'Golpe',
  'Laceración',
  'Energía',
  'Espiritual',
  'Vital',
]

export const PERICIAS = [
  { key: 'ninguna', name: 'Ninguna', description: '' },
  { key: 'mano_secundaria', name: 'Mano secundaria', description: 'La segunda Acometida en el turno cuesta 1 punto de concentración en lugar de 2.' },
  { key: 'defensiva', name: 'Defensiva', description: 'Puedes usar Prevenirse (dar desventaja a los ataques contra ti) aunque no tengas una pared o roca cerca.' },
  { key: 'preparacion_rapida', name: 'Preparación rápida', description: 'Puedes desenvainar el arma como acción gratuita (▷).' },
  { key: 'inercia', name: 'Inercia', description: 'Recibes un dado de ventaja si cargaste al menos 3 metros antes de golpear.' },
  { key: 'mortifera', name: 'Mortífera', description: 'Si sacas una Oportunidad, puedes usarla para causar una lesión (herida grave o permanente) directamente.' },
  { key: 'indirecta', name: 'Indirecta', description: 'Atacas por encima de obstáculos y el enemigo no puede esconderse tras su escudo contra tu disparo.' },
  { key: 'perforante', name: 'Perforante', description: 'Tu daño entra limpio, ignorando la armadura física del rival.' },
]
