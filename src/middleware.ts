// src/middleware.ts
import { withAuth } from "next-auth/middleware";

// Export the function correctly
export { withAuth as middleware };

// Optional: matcher to specify which paths to protect
export const config = {
  matcher: ["/service/:path*", "/about/:path*"],  // Protect routes under /service and /about
};
