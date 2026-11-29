"use client";

import { useEffect, useState } from "react";

type MockProviderProps = {
  children: React.ReactNode;
};

export default function MockProvider({ children }: MockProviderProps) {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let active = true;

    import("@/mocks/browser")
      .then(({ startMockWorker }) => startMockWorker())
      .then(() => {
        if (active) {
          setReady(true);
        }
      })
      .catch((startError: unknown) => {
        if (active) {
          setError(
            startError instanceof Error
              ? startError
              : new Error("Falha ao iniciar o Mock Service Worker"),
          );
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return (
      <main role="alert" style={{ textAlign: "center" }}>
        Não foi possível iniciar a camada de dados: {error.message}
      </main>
    );
  }

  return ready ? children : null;
}
