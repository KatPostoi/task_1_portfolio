const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

export const withBasePath = (path: `/${string}`) => `${basePath}${path}`;

export const getRoutePath = (pathname: string) => {
  if (basePath && pathname !== basePath && !pathname.startsWith(`${basePath}/`)) return null;
  return pathname.slice(basePath.length).replace(/\/+$/, '') || '/';
};
