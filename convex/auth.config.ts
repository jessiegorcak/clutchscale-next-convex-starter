// Convex JWT Auth configuration for Clerk.
// Set CLERK_JWT_ISSUER_DOMAIN in your Convex Dashboard -> Settings -> Environment Variables.
const authConfig = {
  providers: [
    {
      domain: process.env.CLERK_JWT_ISSUER_DOMAIN || "https://example.clerk.accounts.dev",
      applicationID: "convex",
    },
  ],
};

export default authConfig;
