// Corre Vitest desde la ruta real del proyecto. En Windows, una terminal abierta en `c:\...` (letra de unidad en
// minuscula, como la de VS Code) hace que Vitest se cargue dos veces y fallen todos los tests.
import { spawnSync } from 'node:child_process';
import { realpathSync } from 'node:fs';
import { join } from 'node:path';

const raiz = realpathSync.native(process.cwd());
const vitest = join(raiz, 'node_modules/vitest/vitest.mjs');
const { status } = spawnSync(process.execPath, [vitest, 'run', ...process.argv.slice(2)], {
  cwd: raiz,
  stdio: 'inherit',
});
process.exit(status ?? 1);
