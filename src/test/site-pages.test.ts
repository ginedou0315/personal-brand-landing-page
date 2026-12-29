import { describe, expect, it } from "vitest";
import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";
import { pageOrder, pagePaths } from "@/lib/site-pages";

describe("multi-page site", () => {
  it("has five pages that each match a real route", () => {
    expect(pageOrder).toEqual(["about", "home", "resume", "projects", "contact"]);
    // About me is first in the menu, but the homepage stays the landing page
    expect(pagePaths.home).toBe("/");
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const key of pageOrder) {
      expect(router.matchRoutes(pagePaths[key]).at(-1)?.routeId).not.toBe(rootRouteId);
    }
  });
});
