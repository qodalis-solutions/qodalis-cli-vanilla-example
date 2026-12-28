import '@qodalis/cli/assets/styles.css';
import { CliEngine } from '@qodalis/cli';
import { guidModule } from '@qodalis/cli-guid';
import { filesModule } from '@qodalis/cli-files';
import { usersModule } from '@qodalis/cli-users';
import { standardPreset } from '@qodalis/cli-preset-standard';

const container = document.getElementById('terminal')!;

const engine = new CliEngine(container, {});

engine.registerModules([
    ...standardPreset,
    guidModule,
    filesModule,
    usersModule,
]);

engine.start();
