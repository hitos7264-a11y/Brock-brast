/**
 * Block Blast Ultimate - Colors Data
 * ブロック色の定義
 */

const BB_COLORS = {
    // Base palette
    palette: [
        { id: 'red',    base: '#ef4444', light: '#f87171', dark: '#b91c1c', glow: '#fca5a5' },
        { id: 'orange', base: '#f97316', light: '#fb923c', dark: '#c2410c', glow: '#fdba74' },
        { id: 'yellow', base: '#eab308', light: '#facc15', dark: '#a16207', glow: '#fde047' },
        { id: 'green',  base: '#22c55e', light: '#4ade80', dark: '#15803d', glow: '#86efac' },
        { id: 'teal',   base: '#14b8a6', light: '#2dd4bf', dark: '#0f766e', glow: '#5eead4' },
        { id: 'blue',   base: '#3b82f6', light: '#60a5fa', dark: '#1d4ed8', glow: '#93c5fd' },
        { id: 'indigo', base: '#6366f1', light: '#818cf8', dark: '#4338ca', glow: '#a5b4fc' },
        { id: 'purple', base: '#a855f7', light: '#c084fc', dark: '#7c3aed', glow: '#d8b4fe' },
        { id: 'pink',   base: '#ec4899', light: '#f472b6', dark: '#be185d', glow: '#f9a8d4' },
        { id: 'rose',   base: '#f43f5e', light: '#fb7185', dark: '#be123c', glow: '#fda4af' }
    ],
    
    // Special colors
    special: {
        rainbow: ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7'],
        gold:    { base: '#fbbf24', light: '#fde047', dark: '#d97706', glow: '#fef3c7' },
        silver:  { base: '#d1d5db', light: '#f3f4f6', dark: '#6b7280', glow: '#e5e7eb' },
        bronze:  { base: '#b45309', light: '#d97706', dark: '#78350f', glow: '#f59e0b' },
        obsidian:{ base: '#1e1b4b', light: '#312e81', dark: '#0f0f1e', glow: '#6366f1' },
        ruby:    { base: '#dc2626', light: '#ef4444', dark: '#991b1b', glow: '#fca5a5' },
        emerald: { base: '#059669', light: '#10b981', dark: '#065f46', glow: '#6ee7b7' },
        sapphire:{ base: '#1e40af', light: '#3b82f6', dark: '#1e3a8a', glow: '#93c5fd' }
    },
    
    getById(id) {
        return this.palette.find(c => c.id === id);
    },
    
    getByIndex(idx) {
        return this.palette[idx % this.palette.length];
    },
    
    random() {
        return BB_Utils.pick(this.palette);
    },
    
    // Get lighter version
    getLighter(color, amount = 20) {
        return BB_Utils.shadeColor(color, amount);
    },
    
    getDarker(color, amount = 20) {
        return BB_Utils.shadeColor(color, -amount);
    }
};
