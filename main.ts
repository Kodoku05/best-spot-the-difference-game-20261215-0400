import {cpSync, mkdirSync, writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {buildDossier} from './vendor/makefun-game.ts'

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output'
mkdirSync(outputDir, {recursive:true})
for (const folder of ['game','screenshots']) cpSync(folder,join(outputDir,folder),{recursive:true})
writeFileSync(join(outputDir,'dossier.json'),buildDossier(outputDir,{text_max_bytes:65536}))
