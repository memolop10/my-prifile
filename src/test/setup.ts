/**
 * Preparación común de las pruebas.
 *
 * Añade los matchers de jest-dom (`toBeInTheDocument`, `toHaveAttribute`…) y
 * limpia el DOM entre pruebas, para que una no vea lo que renderizó la
 * anterior.
 */

import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(cleanup)
