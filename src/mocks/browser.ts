import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

export const worker = setupWorker(...handlers);

let startPromise: ReturnType<typeof worker.start> | undefined;

export const startMockWorker = () => {
  if (!startPromise) {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    startPromise = worker.start({
      onUnhandledRequest: "bypass",
      serviceWorker: {
        url: `${basePath}/mockServiceWorker.js`,
      },
    });
  }

  return startPromise;
};
