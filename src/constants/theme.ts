export function palette(highContrast: boolean) {
  return highContrast ? {
    background: '#000000', surface: '#111111', text: '#ffffff', muted: '#e5e5e5',
    accent: '#ffe65b', buttonText: '#000000', border: '#ffffff', error: '#ffb6b6',
  } : {
    background: '#f9f7f1', surface: '#ffffff', text: '#213431', muted: '#425752',
    accent: '#245d50', buttonText: '#ffffff', border: '#9aaca4', error: '#9d3030',
  };
}
export type Palette = ReturnType<typeof palette>;
