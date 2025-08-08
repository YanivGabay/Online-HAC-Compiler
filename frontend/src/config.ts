interface Config {
  BACKEND_URL: string;
}

const defaultBackendUrl = (() => {
  try {
    if (typeof window !== 'undefined' && window.location) {
      const { protocol, hostname } = window.location;
      const port = '3001';
      return `${protocol}//${hostname}:${port}`;
    }
  } catch {}
  return 'http://localhost:3001';
})();

export const config: Config = {
  BACKEND_URL: (import.meta as any).env?.VITE_BACKEND_URL || defaultBackendUrl
};