// Shared vi.mock factories: `vi.mock(path, async () => (await import("../mocks")).walletRootModule)`.
import type { ReactNode } from "react";

/** WalletRoot without the wagmi provider. */
export const walletRootModule = {
  default: ({ children }: { children: ReactNode }) => <>{children}</>,
};

/** IndexerProvider with a fixed feed status. */
export const indexerModule = (feed: "live" | "polling" | "connecting" = "live") => ({
  useFeedStatus: () => feed,
  IndexerProvider: ({ children }: { children: ReactNode }) => <>{children}</>,
});

/** wagmi useAccount driven by the test's address getter (undefined = disconnected). */
export const wagmiModule = (address: () => string | undefined) => ({
  useAccount: () => { const a = address(); return { address: a, isConnected: !!a }; },
});

/** Toasts useToast returning the test's spy. */
export const toastsModule = (toast: unknown) => ({ useToast: () => toast });

/** useTxAction in the idle phase; run is the test's spy. */
export const idleTxActionModule = (run: unknown) => ({
  useTxAction: () => ({ state: { phase: "idle" }, run, busy: false }),
});
