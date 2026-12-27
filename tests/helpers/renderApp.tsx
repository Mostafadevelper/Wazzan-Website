import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { loadConfig, type AppConfig } from '@/config/appConfig';
import { createServices } from '@/config/container';
import type { Release } from '@/domain/entities/Release';
import { ReleaseSourceError, type ReleaseRepository } from '@/domain/repositories/ReleaseRepository';
import { AppProviders, AppRoutes } from '@/presentation/AppRoutes';

export type ReleaseSource = Release[] | ReleaseSourceError | (() => Promise<Release[]>);

export function fakeRepository(source: ReleaseSource): ReleaseRepository & { calls: number } {
  const repo = {
    calls: 0,
    async listPublished() {
      repo.calls++;
      if (source instanceof ReleaseSourceError) throw source;
      return typeof source === 'function' ? source() : source;
    },
  };
  return repo;
}

export function renderApp(route: string, source: ReleaseSource = [], configEnv: Record<string, string> = {}) {
  const config: AppConfig = loadConfig(configEnv);
  const releases = fakeRepository(source);
  const services = createServices(config, { releases });
  const view = render(
    <AppProviders services={services}>
      <MemoryRouter initialEntries={[route]}>
        <AppRoutes />
      </MemoryRouter>
    </AppProviders>,
  );
  return { ...view, releases };
}
