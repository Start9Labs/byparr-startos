import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.1.1:2',
  releaseNotes: {
    en_US:
      'Fixed the setup instructions: to connect Byparr, run **Connect Byparr** in Prowlarr.',
    es_ES:
      'Se corrigieron las instrucciones de configuración: para conectar Byparr, ejecuta **Conectar Byparr** en Prowlarr.',
    de_DE:
      'Die Einrichtungsanleitung wurde korrigiert: Um Byparr zu verbinden, führe in Prowlarr **Byparr verbinden** aus.',
    pl_PL:
      'Poprawiono instrukcję konfiguracji: aby połączyć Byparr, uruchom w Prowlarr akcję **Połącz Byparr**.',
    fr_FR:
      'Instructions de configuration corrigées : pour connecter Byparr, exécutez **Connecter Byparr** dans Prowlarr.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
