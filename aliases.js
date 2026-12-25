// These mirror the "paths" in jsconfig.json (which are for the editor).
// Keep the two in step.
import { fileURLToPath } from 'node:url'

const dir = path => fileURLToPath(new URL(path, import.meta.url))

export default {
  '@/config':  dir('./config'),
  '@/section': dir('./web/section'),
  '@/site':    dir('./web/site'),
  '@/styles':  dir('./styles'),
  '@/svg':     dir('./web/svg'),
}
