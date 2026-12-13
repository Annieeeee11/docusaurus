/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type {ReactNode} from 'react';
import clsx from 'clsx';
import NavbarColorModeToggle from '@theme/Navbar/ColorModeToggle';
import type {Props} from '@theme/NavbarItem/ColorModeToggleNavbarItem';

import styles from './styles.module.css';

export default function ColorModeToggleNavbarItem({
  mobile,
  className,
}: Props): ReactNode {
  // The mobile sidebar header already renders the color mode toggle
  if (mobile) {
    return null;
  }

  return (
    <NavbarColorModeToggle
      className={clsx(styles.colorModeToggle, className)}
    />
  );
}
