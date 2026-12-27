import { useCallback } from 'react';
import type { DownloadOverviewDto, ReleaseHistoryDto } from '@/application/dto/ReleaseDto';
import { useServices } from '../providers/ServicesProvider';
import { useAsyncResource } from './useAsyncResource';

export function useDownloadOverview() {
  const { getDownloadOverview } = useServices();
  const load = useCallback((): Promise<DownloadOverviewDto> => getDownloadOverview.execute(), [getDownloadOverview]);
  return useAsyncResource(load);
}

export function useReleaseHistory() {
  const { getReleaseHistory } = useServices();
  const load = useCallback((): Promise<ReleaseHistoryDto> => getReleaseHistory.execute(), [getReleaseHistory]);
  return useAsyncResource(load);
}
