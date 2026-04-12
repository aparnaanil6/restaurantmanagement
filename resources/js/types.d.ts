declare global {
  const route: (name: string, params?: any, absolute?: boolean) => string;
}

export {};