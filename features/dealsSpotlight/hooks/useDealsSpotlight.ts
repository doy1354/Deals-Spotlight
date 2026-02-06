import { useCallback, useEffect, useMemo, useState } from 'react';

import { getDealById, listDeals } from '../api/dealsRepository';
import type { Deal, DealId } from '../model/deal';
import type { DealsListQuery } from '../logic/dealsListLogic';
import { selectDeals } from '../logic/dealsListLogic';

type AsyncState<T> = {
  data: T | null;
  error: Error | null;
  isLoading: boolean;
};

export function useDealsSpotlightList(query: DealsListQuery) {
  const [state, setState] = useState<AsyncState<Deal[]>>({
    data: null,
    error: null,
    isLoading: true,
  });

  const fetch = useCallback(async () => {
    setState((s) => ({ ...s, isLoading: true, error: null }));
    try {
      const deals = await listDeals();
      setState({ data: deals, error: null, isLoading: false });
    } catch (e) {
      setState({ data: null, error: e instanceof Error ? e : new Error('Failed to load deals'), isLoading: false });
    }
  }, []);

  useEffect(() => {
    fetch();
  }, [fetch]);

  const selectedDeals = useMemo(() => {
    if (!state.data) return [];
    return selectDeals(state.data, query);
  }, [state.data, query]);

  return {
    deals: selectedDeals,
    isLoading: state.isLoading,
    error: state.error,
    refresh: fetch,
  };
}

export function useDealDetails(dealId: DealId | null) {
  const [state, setState] = useState<AsyncState<Deal | undefined>>({
    data: null,
    error: null,
    isLoading: true,
  });

  const fetch = useCallback(async () => {
    if (!dealId) {
      setState({ data: null, error: new Error('Missing deal id'), isLoading: false });
      return;
    }

    setState((s) => ({ ...s, isLoading: true, error: null }));
    try {
      const deal = await getDealById(dealId);
      setState({ data: deal, error: null, isLoading: false });
    } catch (e) {
      setState({
        data: null,
        error: e instanceof Error ? e : new Error('Failed to load deal'),
        isLoading: false,
      });
    }
  }, [dealId]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return {
    deal: state.data,
    isLoading: state.isLoading,
    error: state.error,
    refresh: fetch,
  };
}


