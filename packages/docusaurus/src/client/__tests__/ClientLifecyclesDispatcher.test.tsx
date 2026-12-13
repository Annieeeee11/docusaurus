/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
// @vitest-environment jsdom
import {describe, expect, it, vi} from 'vitest';
import {render} from '@testing-library/react';
import ClientLifecyclesDispatcher from '../ClientLifecyclesDispatcher';
import type {Location} from 'history';

vi.mock('@generated/client-modules', () => ({default: []}));

const previousLocation: Location = {
  pathname: '/page',
  search: '',
  hash: '',
  state: undefined,
};

function navigateTo(location: Location) {
  const scrollIntoView = vi.fn();
  // jsdom doesn't implement scrollIntoView()
  Element.prototype.scrollIntoView = scrollIntoView;

  render(
    <ClientLifecyclesDispatcher
      previousLocation={previousLocation}
      location={location}>
      <div id="target" />
    </ClientLifecyclesDispatcher>,
  );
  return {scrollIntoView};
}

describe('ClientLifecyclesDispatcher', () => {
  it('scrolls to the hash element after a navigation', () => {
    const {scrollIntoView} = navigateTo({
      pathname: '/page',
      search: '?tab=ios',
      hash: '#target',
      state: undefined,
    });
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
  });

  it('does not scroll when the location state prevents it', () => {
    const {scrollIntoView} = navigateTo({
      pathname: '/page',
      search: '?tab=ios',
      hash: '#target',
      state: {preventScroll: true},
    });
    expect(scrollIntoView).not.toHaveBeenCalled();
  });
});
