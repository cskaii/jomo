export const TAB_TRANSITION_MS = 120;
export const WELCOME_TRANSITION_MS = 600;

export type NavigationTransition = { route: string; active: boolean; welcomed: boolean };
export type TransitionEvent = { type: "navigate" | "finish"; route: string };

export function initialTransition(route: string): NavigationTransition {
  return { route, active: true, welcomed: false };
}

export function navigationTransition(state: NavigationTransition, event: TransitionEvent): NavigationTransition {
  if (event.type === "navigate") {
    if (event.route === state.route) return state;
    // Activities provides its own immediate header and independent loading states.
    const active = !state.welcomed || event.route.split("?")[0] !== "/activities";
    return { ...state, route: event.route, active };
  }
  // A rapid second navigation must not be dismissed by the previous route's timer.
  return event.route === state.route ? { ...state, active: false, welcomed: true } : state;
}
