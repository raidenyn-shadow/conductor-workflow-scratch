import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { setTimeout } from 'node:timers/promises';

await setTimeout(150_000);

const cwd = fileURLToPath(new URL('..', import.meta.url));
const { status } = spawnSync(process.execPath, ['--test', 'src/'], { cwd, stdio: 'inherit' });

process.exitCode = status ?? 1;
