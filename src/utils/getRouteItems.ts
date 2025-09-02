import type { IRouteItem, TRole } from "@/types";

export function getPermittedRouteItems(routeItems: IRouteItem[], role: TRole) {
  if (!routeItems) return;

  return routeItems.filter((route) => route.requiredRoles?.includes(role));
}
