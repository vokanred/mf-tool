import { ModuleFederationConfig } from '@nx/module-federation';

const config: ModuleFederationConfig = {
  name: 'ida',
  exposes: {
    './Chat': 'apps/ida/src/app/chat.ts',
    './Tool': 'apps/ida/src/app/tool.ts',
  },
};

/**
 * Nx requires a default export of the config to allow correct resolution of the module federation graph.
 **/
export default config;
