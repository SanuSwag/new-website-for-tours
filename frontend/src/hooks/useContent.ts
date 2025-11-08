import defaultContent from '../content/defaultContent';
import { useAsyncData } from './useAsyncData';
import { contentApi } from '../services/api';

export function useContent() {
  const state = useAsyncData(() => contentApi.get(), []);

  const merged = {
    ...defaultContent,
    ...(state.data ?? {}),
  };

  return {
    content: merged,
    loading: state.loading,
    error: state.error,
    refetch: state.refetch,
  };
}


