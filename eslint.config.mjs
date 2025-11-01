import { defineConfig } from 'eslint/config';
import baseConfig from './.config/eslint.config.mjs';

export default defineConfig([
  {
    ignores: [
      '**/node_modules/',
      '**/npm-debug.log*',
      '**/yarn-debug.log*',
      '**/coverage/',
      '**/*.tgz',
      '**/.DS_Store',
      '**/._*',
      '**/.Trashes',
      '**/Thumbs.db',
      '**/.vscode/',
      '**/.idea/',
      '**/*.swp',
      '**/logs/',
      '**/*.log',
      '**/tmp/',
      '**/temp/',
      '**/.env*',
    ],
  },
  ...baseConfig,
]);
