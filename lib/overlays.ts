import { useSyncExternalStore } from "react";

/*
 * The modal layers that are open, newest last: a sheet now, a dialog later. While one
 * is open the rest of the page is blocked and hidden from screen readers, so anything
 * that must stay usable on top of it (the toast stack, a menu) renders inside its layer,
 * and out of its way.
 */

export type Modal = {
  /** The open modal's layer (its portal): what goes on top of the modal renders inside it. */
  element: HTMLElement;
  /** The edge it covers, so things can keep clear of it. */
  edge: "top" | "right" | "bottom" | "left";
};

let open: Modal[] = [];
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

/** Registers an open modal; call the returned function when it closes. */
export function openModal(modal: Modal) {
  open = [...open, modal];
  emit();
  return () => {
    open = open.filter((m) => m !== modal);
    emit();
  };
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** The newest open modal, or null. */
export const useTopModal = () => useSyncExternalStore(subscribe, () => open.at(-1) ?? null, () => null);
