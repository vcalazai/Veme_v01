export const theme = {
  colors: {
    orangeStart: '#FFA53E', orangeEnd: '#FF7A1B',
    sandBg: '#FFF5E9', sandTint: '#FDEEDC',
    oceanLight: '#CFE7F6', oceanMid: '#AED3EF',
    text: '#141414', textMuted: '#777777', line: '#E8E8E8',
    pillBg: '#FFE4C6', white: '#FFFFFF',
    tabIconInactive: '#BDBDBD', success: '#22C55E',
    pinSelf: '#5AA3D6', pinRing: '#C8DDEE',
    friendPin: '#34D6A6'
  },
  radius: { xs: 8, sm: 12, md: 16, lg: 20, xl: 24, pill: 28, round: 999 },
  shadow: {
    soft: { elevation: 3, ios: { x: 0, y: 4, blur: 12, alpha: 0.1 } },
    hard: { elevation: 6, ios: { x: 0, y: 10, blur: 20, alpha: 0.18 } }
  },
  type: {
    family: 'SF Pro / Inter',
    h1: { size: 28, weight: '700', lh: 34 },
    h2: { size: 20, weight: '700', lh: 24 },
    body: { size: 16, weight: '500', lh: 22 },
    small: { size: 13, weight: '500', lh: 18 },
    micro: { size: 11, weight: '500', lh: 14 }
  }
};
export type Theme = typeof theme;
