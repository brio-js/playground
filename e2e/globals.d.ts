import type { BrioGame } from "@brio-js/core";

declare global {
    interface Window {
        /** The running game, exposed by the demo games for these tests. */
        brioGame?: BrioGame;
    }
}
