export type AnalyticsEvent = 'deal_impression' | 'deal_click';

export type AnalyticsProps = Record<string, string | number | boolean | null | undefined>;

export interface AnalyticsClient {
  track: (event: AnalyticsEvent, props?: AnalyticsProps) => void;
}

class ConsoleAnalyticsClient implements AnalyticsClient {
  track(event: AnalyticsEvent, props?: AnalyticsProps) {
    // In a real app this would forward into Segment/Amplitude/etc.
    // Keeping console output makes it easy to verify during homework review.
    // eslint-disable-next-line no-console
    console.log('[analytics]', event, props ?? {});
  }
}

let client: AnalyticsClient = new ConsoleAnalyticsClient();

export function setAnalyticsClient(nextClient: AnalyticsClient) {
  client = nextClient;
}

export function track(event: AnalyticsEvent, props?: AnalyticsProps) {
  client.track(event, props);
}


