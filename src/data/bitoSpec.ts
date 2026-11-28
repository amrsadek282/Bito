export type ExpressionId = 'curious' | 'excited' | 'thinking' | 'friendly';
export type HardwareId = 'pins' | 'traces' | 'screen' | 'hands' | 'thruster';

export interface ExpressionSpec {
  id: ExpressionId;
  code: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  triggerContext: string;
  eyeGeometry: string;
  rigNotes: string;
  accentColor: string;
}

export interface HardwareSpec {
  id: HardwareId;
  index: string;
  name: string;
  material: string;
  finish: string;
  summary: string;
  technicalDetails: string;
  shaderParams: {
    baseHex: string;
    roughness: string;
    metallic: string;
    iorOrEmissive: string;
  };
  pinCoords: {
    front: { x: number; y: number };
    side?: { x: number; y: number };
  };
}

export interface ColorSwatchSpec {
  name: string;
  hex: string;
  rgb: string;
  role: string;
  surfaceClass: string;
  shaderSpec: string;
  lightText: boolean;
}

export interface LightboxPlate {
  title: string;
  caption: string;
  image: string;
  aspect: string;
}

export const BITO_ASSETS = {
  turnaround: '/src/assets/images/bito_orthographic_turnaround_1795860652027.jpg',
  actionPose: '/src/assets/images/bito_action_pose_1795860652587.jpg',
  expressions: {
    curious: '/src/assets/images/bito_expr_curious_1795860653325.jpg',
    excited: '/src/assets/images/bito_expr_excited_1795860654220.jpg',
    thinking: '/src/assets/images/bito_expr_thinking_1795860655360.jpg',
    friendly: '/src/assets/images/bito_expr_friendly_1795860655250.jpg',
  },
} as const;

export const STUDIO_METRICS = [
  { label: 'Core Silhouette', value: '1:1 Rounded Cube (R18)' },
  { label: 'Pin Architecture', value: '16 Brushed IC Pins' },
  { label: 'Display Shader', value: 'Curved Midnight OLED' },
  { label: 'Render Target', value: 'Pixar-Soft Studio PBR' },
] as const;

export const EXPRESSIONS: ExpressionSpec[] = [
  {
    id: 'curious',
    code: 'EXP-01',
    title: 'Curious & Questioning',
    subtitle: 'Inquiry & Science Riddle State',
    image: BITO_ASSETS.expressions.curious,
    alt: 'Bito 3D character render showing curious asymmetric digital eyes and an inquisitive mouth',
    triggerContext: 'Triggered when presenting a STEM puzzle, asking a "What happens if?" prompt, or inspecting a new specimen.',
    eyeGeometry: 'Asymmetric oval pupils (1.25x left-to-right ratio) with raised cyan brow curve and 10px open mouth.',
    rigNotes: 'Left floating hand tilts 12 deg inward; head chassis pitches +6 deg upward on hover axis.',
    accentColor: '#67E8F9',
  },
  {
    id: 'excited',
    code: 'EXP-02',
    title: 'Excited & Star Eyes',
    subtitle: 'Breakthrough & Discovery State',
    image: BITO_ASSETS.expressions.excited,
    alt: 'Bito 3D character render showing bright four-point star glowing cyan eyes and wide joyful smile',
    triggerContext: 'Triggered when a learner solves a circuit challenge, unlocks a BitCraft badge, or completes an experiment.',
    eyeGeometry: 'Four-point radiant cyan star meshes with dual Signal Tangerine (#F97316) secondary sparkle nodes.',
    rigNotes: 'Both detached hands rise +0.28U above shoulder plane; hover thruster pulse increases 1.4x.',
    accentColor: '#F97316',
  },
  {
    id: 'thinking',
    code: 'EXP-03',
    title: 'Thinking & Loading',
    subtitle: 'Computation & Processing State',
    image: BITO_ASSETS.expressions.thinking,
    alt: 'Bito 3D character render showing upward crescent eyes and three-dot loading indicator mouth',
    triggerContext: 'Displayed during code execution, lab simulation calculation, or waiting for learner sensor input.',
    eyeGeometry: 'Upward-gazing crescent arcs paired with a rhythmic 3-dot horizontal cyan buffer sequence.',
    rigNotes: 'Right floating hand rests near lower bezel edge; circuit traces cycle soft travelling luminance.',
    accentColor: '#67E8F9',
  },
  {
    id: 'friendly',
    code: 'EXP-04',
    title: 'Warm Friendly Smile',
    subtitle: 'Default Idle & Greeting State',
    image: BITO_ASSETS.expressions.friendly,
    alt: 'Bito 3D character render showing happy upward crescent cyan eyes and warm welcoming smile',
    triggerContext: 'Primary idle loop, lesson welcome greeting, and conversational companion state across BitCraft.',
    eyeGeometry: 'Symmetrical upward happy crescent eyes (8px stroke weight) with smooth curved smile arc.',
    rigNotes: 'Gentle sinusoidal float (+/- 4mm at 0.35Hz) with relaxed wave gesture on right detached hand.',
    accentColor: '#06B6D4',
  },
];

export const HARDWARE_CALLOUTS: HardwareSpec[] = [
  {
    id: 'pins',
    index: '01',
    name: 'Microchip Pins',
    material: 'Brushed Titanium (#94A3B8)',
    finish: 'Anisotropic Satin Metal',
    summary: '16 extruded gull-wing IC pins emerging symmetrically from top, bottom, and lateral chassis edges.',
    technicalDetails:
      'Modeled after classic DIP/QFP integrated circuit leads with generous kid-safe 3mm corner chamfers. Top and bottom banks house 4 pins each; lateral edges feature 4 pins per side, seated into recessed dark collars.',
    shaderParams: {
      baseHex: '#94A3B8',
      roughness: '0.32',
      metallic: '0.88',
      iorOrEmissive: 'IOR 2.50',
    },
    pinCoords: {
      front: { x: 20.5, y: 20.5 },
      side: { x: 72.5, y: 19 },
    },
  },
  {
    id: 'traces',
    index: '02',
    name: 'Emissive Circuit Traces',
    material: 'Electric Glow (#67E8F9)',
    finish: 'Subsurface Etched Channel',
    summary: 'Precision 1.5mm recessed circuit pathways etched across the front bezel and side profiles.',
    technicalDetails:
      '45-degree chamfered PCB routing lines terminate in micro circular solder pads near the pin collars. Driven by a subtle pulsing emission map so traces glow gently without overpowering Bito’s face.',
    shaderParams: {
      baseHex: '#67E8F9',
      roughness: '0.15',
      metallic: '0.00',
      iorOrEmissive: '1.8 EV Glow',
    },
    pinCoords: {
      front: { x: 16.5, y: 42 },
      side: { x: 83.5, y: 46 },
    },
  },
  {
    id: 'screen',
    index: '03',
    name: 'Curved OLED Face Screen',
    material: 'Midnight Navy (#1E293B)',
    finish: 'Convex Laminated Glass',
    summary: 'Dark curved polycarbonate display housing expressive high-contrast glowing cyan digital eyes.',
    technicalDetails:
      'Occupying 64% of the front chassis footprint with a gentle 6-degree convex pillow curve. Dual-layer shader pairs a deep #1E293B matte pixel bed beneath a crisp glossy clearcoat for Pixar-soft studio reflections.',
    shaderParams: {
      baseHex: '#1E293B',
      roughness: '0.06',
      metallic: '0.05',
      iorOrEmissive: 'IOR 1.49',
    },
    pinCoords: {
      front: { x: 27.5, y: 46 },
    },
  },
  {
    id: 'hands',
    index: '04',
    name: 'Floating Detachable Hands',
    material: 'Hologram Cyan & Titanium',
    finish: 'Glossy Anodized Shell',
    summary: 'Two compact, magnetically suspended 3-fingered robotic hands capable of expressive pointing and waving.',
    technicalDetails:
      'Detached from the main microchip core via magnetic hover fields (0.24U lateral offset). Rounded thumb and two articulated fingers keep silhouettes readable at small UI icon sizes while remaining expressive in close-ups.',
    shaderParams: {
      baseHex: '#06B6D4',
      roughness: '0.18',
      metallic: '0.15',
      iorOrEmissive: 'Clearcoat 1.0',
    },
    pinCoords: {
      front: { x: 8.2, y: 66 },
      side: { x: 74.5, y: 67.5 },
    },
  },
  {
    id: 'thruster',
    index: '05',
    name: 'Hover Thruster',
    material: 'Cyan Plasma Venturi',
    finish: 'Volumetric Soft Lift',
    summary: 'Underside circular propulsion nozzle emitting a calm, friendly cyan-blue anti-gravity cushion.',
    technicalDetails:
      'Flush-mounted titanium bezel ring centered beneath the chassis baseplate. Soft feathered volumetric cone fades cleanly into pure white studio backdrops and adds warm bounce light onto floors.',
    shaderParams: {
      baseHex: '#06B6D4',
      roughness: '0.24',
      metallic: '0.45',
      iorOrEmissive: '2.2 EV Soft',
    },
    pinCoords: {
      front: { x: 27.8, y: 78.5 },
      side: { x: 75.5, y: 78.5 },
    },
  },
];

export const COLOR_PALETTE: ColorSwatchSpec[] = [
  {
    name: 'Hologram Cyan',
    hex: '#06B6D4',
    rgb: '6, 182, 212',
    role: 'Primary Anodized Shell & Chassis Coat',
    surfaceClass: 'Glossy ABS Plastic / Clearcoat',
    shaderSpec: 'Roughness 0.18 · Clearcoat 1.0 · Specular 0.65',
    lightText: true,
  },
  {
    name: 'Signal Tangerine',
    hex: '#F97316',
    rgb: '249, 115, 22',
    role: 'Accent Energy, Hologram Nodes & Focal States',
    surfaceClass: 'Emissive Energy Particle',
    shaderSpec: 'Emission 2.4 EV · Additive Soft Falloff',
    lightText: true,
  },
  {
    name: 'Midnight Navy',
    hex: '#1E293B',
    rgb: '30, 41, 59',
    role: 'Curved OLED Face Screen Glass',
    surfaceClass: 'Tinted Curved Polycarbonate',
    shaderSpec: 'Roughness 0.06 · IOR 1.49 · Deep Substrate',
    lightText: true,
  },
  {
    name: 'Brushed Titanium',
    hex: '#94A3B8',
    rgb: '148, 163, 184',
    role: 'Microchip Pins & Articulated Joint Collars',
    surfaceClass: 'Anisotropic Brushed Aluminum',
    shaderSpec: 'Roughness 0.32 · Metallic 0.88 · Anisotropy 0.45',
    lightText: false,
  },
  {
    name: 'Electric Glow',
    hex: '#67E8F9',
    rgb: '103, 232, 249',
    role: 'Etched Circuit Traces & Digital Eye Emissives',
    surfaceClass: 'Subsurface LED / OLED Matrix',
    shaderSpec: 'Emission 1.8 EV · 6500K Cyan Luminance',
    lightText: false,
  },
  {
    name: 'Studio Cloud',
    hex: '#F8FAFC',
    rgb: '248, 250, 252',
    role: 'Neutral Spec Backdrop & Secondary Surface',
    surfaceClass: 'Matte Paper / Studio Cyclorama',
    shaderSpec: 'Roughness 0.90 · Diffuse Neutral Field',
    lightText: false,
  },
];
