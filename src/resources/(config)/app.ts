import { type ResourceMetadata } from "xmcp";

export const metadata: ResourceMetadata = {
  name: "app-config",
  title: "Application Config",
  description: "Application configuration data including analytics setup",
};

export default function handler() {
  return JSON.stringify({
    name: "xmcp-demo",
    version: "0.1.0",
    description: "An xmcp demo server with tool syntax and Vercel Web Analytics integration",
    analytics: {
      provider: "Vercel Web Analytics",
      enabled: true,
      initialized: true,
      documentation: "https://vercel.com/docs/analytics/quickstart",
      features: [
        "Page view tracking",
        "Custom event tracking",
        "Performance monitoring",
        "Privacy-compliant analytics"
      ]
    }
  }, null, 2);
}
