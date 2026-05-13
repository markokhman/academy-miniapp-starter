/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_LOCAL_TOKEN: string | undefined
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
