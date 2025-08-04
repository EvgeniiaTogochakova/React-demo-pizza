import React from 'react';
import loadable from '@loadable/component';
import { CircleLoader } from '../components';

export const lazyLoad = <P extends {}>( // P - тип пропсов
  loader: () => Promise<{ default: React.ComponentType<P> }>,
) =>
  loadable<P>(loader, {
    fallback: React.createElement(CircleLoader),
  });
