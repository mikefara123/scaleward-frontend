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
  "/app": {
    label: "Dashboard",
  },
  "/app/projects": {
    label: "Projects",
    parent: "/app",
  },
  "/app/pricing": {
    label: "Pricing",
    parent: "/app",
  },
  "/app/business-assistance": {
    label: "Business Assistance",
    parent: "/app",
  },
  "/app/billing": {
    label: "Billing",
    parent: "/app",
  },
  "/app/policy": {
    label: "Policy",
    parent: "/app",
  },
  "/app/profile": {
    label: "Profile",
    parent: "/app",
  },
  "/app/notifications": {
    label: "Notifications",
    parent: "/app",
  },
  "/app/tickets": {
    label: "Tickets",
    parent: "/app",
  },
  "/app/integrations/github": {
    label: "GitHub Integration",
    parent: "/app",
  },
};

/**
 * Generates breadcrumbs based on the current pathname
 * @param pathname The current pathname from usePathname()
 * @returns Array of breadcrumb objects with label, href, and isCurrentPage properties
 */
export function getBreadcrumbs(pathname: string): Breadcrumb[] {
  // Handle dashboard root path
  if (pathname === "/app") {
    return [{ label: "Dashboard", isCurrentPage: true }];
  }

  const breadcrumbs: Breadcrumb[] = [];
  const pathSegments = pathname.split("/").filter(Boolean);

  // Handle dynamic routes (like /app/projects/[uuid])
  if (pathSegments.length > 1) {
    // Check if this is an app route
    if (pathSegments[0] === "app") {
      const baseRoute = `/${pathSegments[0]}/${pathSegments[1]}`;

      if (baseRoute === "/app/projects" && pathSegments.length === 3) {
        // Add dashboard as root
        breadcrumbs.push({ label: "Dashboard", href: "/app" });

        // Add projects as parent
        breadcrumbs.push({ label: "Projects", href: "/app/projects" });

        // Add current project as current page
        breadcrumbs.push({ label: "Project Details", isCurrentPage: true });

        return breadcrumbs;
      }

      if (baseRoute === "/app/requests" && pathSegments.length === 3) {
        // Add dashboard as root
        breadcrumbs.push({ label: "Dashboard", href: "/app" });

        // Add requests as parent
        breadcrumbs.push({ label: "Requests", href: "/app/requests" });

        // Add current request as current page
        breadcrumbs.push({ label: "Request Details", isCurrentPage: true });

        return breadcrumbs;
      }

      if (baseRoute === "/app/tasks" && pathSegments.length === 3) {
        // Add dashboard as root
        breadcrumbs.push({ label: "Dashboard", href: "/app" });

        // Add tasks as parent
        breadcrumbs.push({ label: "Tasks", href: "/app/tasks" });

        // Add current task as current page
        breadcrumbs.push({ label: "Task Details", isCurrentPage: true });

        return breadcrumbs;
      }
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
    { label: "Dashboard", href: "/app" },
    { label: pathSegments[pathSegments.length - 1], isCurrentPage: true },
  ];
}
