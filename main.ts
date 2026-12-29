import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
for (const name of readdirSync('/input'))
        writeFileSync('/output/' + name.slice(0, - 2) + 'out', readFileSync('/input/' + name).map((line) => line^32*(((line|32) -97>>> 0) < 26)));
