export const routes = [
  { path: '/', label: 'Home', shortLabel: 'Boot' },
  { path: '/system', label: 'System Analysis', shortLabel: 'System' },
  { path: '/memories', label: 'Saved Memories', shortLabel: 'Memories' },
  { path: '/achievements', label: 'Achievements', shortLabel: 'Achievements' },
  { path: '/call', label: 'Call Papa', shortLabel: 'Call' },
  { path: '/message', label: 'Encrypted Data', shortLabel: 'Message' },
  { path: '/gallery', label: 'Memory Wall', shortLabel: 'Gallery' },
  { path: '/legacy', label: 'Legacy Counter', shortLabel: 'Legacy' },
  { path: '/mission', label: 'Mission Status', shortLabel: 'Mission' },
  { path: '/thank-you', label: 'Thank You Papa', shortLabel: 'Thanks' },
]

export function getRouteIndex(path) {
  return routes.findIndex((r) => r.path === path)
}

export function getAdjacentRoutes(path) {
  const index = getRouteIndex(path)
  return {
    prev: index > 0 ? routes[index - 1] : null,
    next: index < routes.length - 1 ? routes[index + 1] : null,
  }
}
