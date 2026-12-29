"use client";

import React, { useMemo } from "react";
import { ClerkProvider, useAuth } from "@clerk/nextjs";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL || "";
const clerkKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || "";

export function isConvexConfigured(): boolean {
  return Boolean(convexUrl && convexUrl.startsWith("http"));
}

export function isClerkConfigured(): boolean {
  return Boolean(clerkKey && clerkKey.startsWith("pk_"));
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const convex = useMemo(() => {
    if (!isConvexConfigured()) return null;
    return new ConvexReactClient(convexUrl);
  }, []);

  if (isClerkConfigured() && convex) {
    return (
      <ClerkProvider publishableKey={clerkKey}>
        <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
          {children}
        </ConvexProviderWithClerk>
      </ClerkProvider>
    );
  }

  if (convex) {
    return <ConvexProvider client={convex}>{children}</ConvexProvider>;
  }

  return <>{children}</>;
}
