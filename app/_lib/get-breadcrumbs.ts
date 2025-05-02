export type Breadcrumb = {
  label: string;
  href?: string;
  isCurrentPage?: boolean;
};

type RouteMapping = {
  [key: string]: {
    label: string;
    parent?: string;
  };
};

// Define route mappings with labels and parent-child relationships
const routeMappings: RouteMapping = {
  "/": {
    label: "Dashboard",
  },
  "/projects": {
    label: "Projects",
    parent: "/",
  },
  "/pricing": {
    label: "Pricing",
    parent: "/",
  },
  "/business-assistance": {
    label: "Business Assistance",
    parent: "/",
  },
  "/billing": {
    label: "Billing",
    parent: "/",
  },
  "/policy": {
    label: "Policy",
    parent: "/",
  },
  "/profile": {
    label: "Profile",
    parent: "/",
  },
  "/notifications": {
    label: "Notifications",
    parent: "/",
  },
  "/tickets": {
    label: "Tickets",
    parent: "/",
  },
};

/**
 * Generates breadcrumbs based on the current pathname
 * @param pathname The current pathname from usePathname()
 * @returns Array of breadcrumb objects with label, href, and isCurrentPage properties
 */
export function getBreadcrumbs(pathname: string): Breadcrumb[] {
  // Handle root path
  if (pathname === "/") {
    return [{ label: "Dashboard", isCurrentPage: true }];
  }

  const breadcrumbs: Breadcrumb[] = [];
  const pathSegments = pathname.split("/").filter(Boolean);

  // Handle dynamic routes (like /projects/[uuid])
  if (pathSegments.length > 1) {
    // Check if this is a known pattern like /projects/[uuid]
    const baseRoute = `/${pathSegments[0]}`;

    if (baseRoute === "/projects" && pathSegments.length === 2) {
      // Add dashboard as root
      breadcrumbs.push({ label: "Dashboard", href: "/" });

      // Add projects as parent
      breadcrumbs.push({ label: "Projects", href: "/projects" });

      // Add current project as current page
      breadcrumbs.push({ label: "Project Details", isCurrentPage: true });

      return breadcrumbs;
    }

    if (baseRoute === "/requests" && pathSegments.length === 2) {
      // Add dashboard as root
      breadcrumbs.push({ label: "Dashboard", href: "/" });

      // Add projects as parent
      breadcrumbs.push({ label: "Requests", href: "/requests" });

      // Add current project as current page
      breadcrumbs.push({ label: "Request Details", isCurrentPage: true });

      return breadcrumbs;
    }

    if (baseRoute === "/tasks" && pathSegments.length === 2) {
      // Add dashboard as root
      breadcrumbs.push({ label: "Dashboard", href: "/" });

      // Add projects as parent
      breadcrumbs.push({ label: "Tasks", href: "/tasks" });

      // Add current project as current page
      breadcrumbs.push({ label: "Task Details", isCurrentPage: true });

      return breadcrumbs;
    }
  }

  // Handle static routes
  let currentRoute = pathname;

  // Find the most specific matching route
  while (currentRoute && !routeMappings[currentRoute]) {
    const lastSlashIndex = currentRoute.lastIndexOf("/");
    if (lastSlashIndex <= 0) break;
    currentRoute = currentRoute.substring(0, lastSlashIndex);
  }

  // If we found a matching route, build the breadcrumb trail
  if (routeMappings[currentRoute]) {
    const breadcrumbTrail: Breadcrumb[] = [];
    let route = currentRoute;

    // Build the trail from current page up to root
    while (route) {
      const mapping = routeMappings[route];
      if (!mapping) break;

      breadcrumbTrail.unshift({
        label: mapping.label,
        href: route === currentRoute ? undefined : route,
        isCurrentPage: route === currentRoute,
      });

      route = mapping.parent || "";
    }

    return breadcrumbTrail;
  }

  // Fallback for unknown routes
  return [
    { label: "Dashboard", href: "/" },
    { label: pathSegments[pathSegments.length - 1], isCurrentPage: true },
  ];
}
