// Outline paths of system icons

export const OS_GLYPHS = {
  back: 'M15 5l-7 7 7 7',
  forward: 'M9 5l7 7-7 7',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  kebab: 'M12 5h.01M12 12h.01M12 19h.01',
  menu: 'M4 7h16M4 12h16M4 17h16',
  share: 'M12 15V3M8 7l4-4 4 4M7 10H6a1 1 0 00-1 1v9a1 1 0 001 1h12a1 1 0 001-1v-9a1 1 0 00-1-1h-1',
  plus: 'M12 5v14M5 12h14',
  plusSquare: 'M5 4h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1zM12 8v8M8 12h8',
  lock: 'M6 11h12v9H6zM9 11V8a3 3 0 016 0v3',
  reload: 'M20 12a8 8 0 11-2.3-5.6M20 4v5h-5',
  star: 'M12 4l2.4 5 5.6.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.6-.8z',
  download: 'M12 4v11M7 10l5 5 5-5M5 20h14',
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  tabs: 'M8 8h12v12H8zM16 8V4H4v12h4',
  book: 'M12 6c-2-2-5-2-8-1v13c3-1 6-1 8 1 2-2 5-2 8-1V5c-3-1-6-1-8 1zM12 6v13',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
  moon: 'M20 14A8 8 0 1110 4a7 7 0 0010 10z',
  gear: 'M12 15a3 3 0 100-6 3 3 0 000 6zM12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2',
  monitor: 'M3 5h18v12H3zM9 21h6M12 17v4',
  installDesk: 'M20 12v5H3V5h9M9 21h6M12 17v4M18 3v7M15 7l3 3 3-3',
  phoneAdd: 'M7 3h10v18H7zM12 9v6M9 12h6',
  copy: 'M9 9h11v11H9zM15 9V4H4v11h5',
  find: 'M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l4 4',
  list: 'M9 7h11M9 12h11M9 17h11M4 7h.01M4 12h.01M4 17h.01',
  close: 'M6 6l12 12M18 6L6 18',
} as const

export type OsGlyph = keyof typeof OS_GLYPHS
