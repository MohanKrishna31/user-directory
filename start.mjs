import { spawn } from 'child_process';
import path from 'path';

const port = process.env.PORT || 4200;

console.log(`Starting Angular dev server on port ${port}...`);

const ngScript = path.join('node_modules', '@angular', 'cli', 'bin', 'ng.js');

const ng = spawn(process.execPath, [
  ngScript,
  'serve',
  '--host', '0.0.0.0',
  '--port', String(port),
  '--disable-host-check',
  '--configuration', 'development'
], {
  stdio: 'inherit',
  cwd: process.cwd(),
  env: {
    ...process.env,
    NG_CLI_ANALYTICS: 'false'
  }
});

ng.on('error', (err) => {
  console.error('Failed to start ng serve:', err);
  process.exit(1);
});

ng.on('exit', (code) => {
  process.exit(code ?? 0);
});
