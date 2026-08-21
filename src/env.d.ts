/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_SITE_STATUS?: 'preview' | 'live';
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
