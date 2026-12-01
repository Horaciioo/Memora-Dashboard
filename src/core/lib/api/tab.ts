// Header naming request tab
export const TAB_HEADER = 'x-memora-tab'

// One identifier per open tab
export const TAB_ID: string = globalThis.crypto?.randomUUID?.() ?? String(Math.random()).slice(2)
