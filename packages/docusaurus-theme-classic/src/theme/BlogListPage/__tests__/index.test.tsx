/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
// @vitest-environment jsdom
import {describe, expect, it, vi} from 'vitest';
import type {ReactNode} from 'react';
import {render} from '@testing-library/react';
import {HelmetProvider, type HelmetServerState} from 'react-helmet-async';
import {TitleFormatterProvider} from '@docusaurus/theme-common/internal';
import {Context} from '@docusaurus/core/src/client/docusaurusContext';
import {RouteContextProvider} from '@docusaurus/core/src/client/routeContext';
import type {Props} from '@theme/BlogListPage';
import BlogListPage from '../index';
import type {DocusaurusContext} from '@docusaurus/types';

vi.mock('@theme/BlogLayout', () => ({
  default: ({children}: {children: ReactNode}) => children,
}));

const docusaurusContext = {
  siteConfig: {
    title: 'My site',
    titleDelimiter: '|',
    url: 'https://example.com',
    baseUrl: '/',
    // eslint-disable-next-line camelcase
    future: {experimental_router: 'browser'},
  },
} as DocusaurusContext;

function renderPageTitle(metadata: {
  blogTitle: string;
  permalink: string;
}): string {
  const helmetContext: {helmet?: HelmetServerState} = {};
  const props = {
    metadata: {...metadata, blogDescription: 'Blog description'},
    items: [],
  } as unknown as Props;

  render(
    <HelmetProvider context={helmetContext}>
      <Context value={docusaurusContext}>
        <RouteContextProvider
          value={{plugin: {id: 'default', name: 'content-blog'}}}>
          <TitleFormatterProvider
            formatter={(params) => params.defaultFormatter(params)}>
            <BlogListPage {...props} />
          </TitleFormatterProvider>
        </RouteContextProvider>
      </Context>
    </HelmetProvider>,
  );

  return helmetContext.helmet!.title.toString();
}

describe('BlogListPage title', () => {
  it('uses blogTitle for a blog served at /blog', () => {
    expect(
      renderPageTitle({blogTitle: 'My blog', permalink: '/blog'}),
    ).toContain('>My blog | My site</title>');
  });

  it('uses blogTitle for a blog served at the site root', () => {
    expect(renderPageTitle({blogTitle: 'My blog', permalink: '/'})).toContain(
      '>My blog | My site</title>',
    );
  });

  it('shows the site title alone when blogTitle is the site title', () => {
    expect(renderPageTitle({blogTitle: 'My site', permalink: '/'})).toContain(
      '>My site</title>',
    );
  });
});
