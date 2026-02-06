import { useSyncExternalStore } from 'react';

export type FeatureFlagKey = 'showDealsSpotlight';

type FeatureFlagsState = Record<FeatureFlagKey, boolean>;

const state: FeatureFlagsState = {
  showDealsSpotlight: true,
};

const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

export function getFeatureFlag(key: FeatureFlagKey) {
  return state[key];
}

export function setFeatureFlag(key: FeatureFlagKey, value: boolean) {
  state[key] = value;
  emit();
}

export function subscribeFeatureFlags(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * Minimal "remote config" abstraction that keeps UI decoupled from the underlying SDK.
 * Swapping this to Firebase Remote Config / LaunchDarkly later should not touch UI code.
 */
export function useFeatureFlag(key: FeatureFlagKey) {
  return useSyncExternalStore(
    subscribeFeatureFlags,
    () => getFeatureFlag(key),
    () => getFeatureFlag(key)
  );
}


