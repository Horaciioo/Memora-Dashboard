import { register } from 'node:module'

// Plain node reads declarations via aliases
register('./resolve-hook.mjs', import.meta.url)
