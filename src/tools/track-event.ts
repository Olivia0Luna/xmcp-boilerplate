import { z } from "zod";
import { type ToolMetadata, type InferSchema } from "xmcp";

// Define the schema for tool parameters
export const schema = {
  eventName: z.string().describe("The name of the event to track"),
  eventData: z.record(z.any()).optional().describe("Optional data associated with the event"),
};

// Define tool metadata
export const metadata: ToolMetadata = {
  name: "track-event",
  description: "Track a custom analytics event using Vercel Web Analytics",
  annotations: {
    title: "Track Analytics Event",
    readOnlyHint: false,
    destructiveHint: false,
    idempotentHint: false,
  },
};

// Tool implementation
export default function trackEvent({ eventName, eventData }: InferSchema<typeof schema>) {
  try {
    // Call the Vercel Analytics tracking function
    if (typeof window !== "undefined" && window.va) {
      window.va("event", {
        name: eventName,
        ...(eventData && { data: eventData }),
      });
      return `Successfully tracked event: ${eventName}`;
    } else {
      return `Analytics tracking is not available in this environment`;
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return `Failed to track event: ${errorMessage}`;
  }
}
