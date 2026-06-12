/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GOOGLE_FORM_ACTION_URL?: string;
  readonly VITE_GOOGLE_FORM_ENTRY_NAME?: string;
  readonly VITE_GOOGLE_FORM_ENTRY_GRADE?: string;
  readonly VITE_GOOGLE_FORM_ENTRY_PART?: string;
  readonly VITE_GOOGLE_FORM_ENTRY_THOUGHT?: string;
  readonly VITE_SITE_ACCESS_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
