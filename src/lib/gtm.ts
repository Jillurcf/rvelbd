import { sendGTMEvent } from "@next/third-parties/google";

export function trackEvent(
  event: string,
  data?: Record<string, unknown>
) {
  sendGTMEvent({
    event,
    ...data,
  });
}