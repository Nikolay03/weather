import { forwardRef } from 'react'
import styled, { css } from 'styled-components'
import { Grid, GridProps } from './grid'
import { responsiveCss, ResponsiveValue } from '../utils/responsive'
import { createShouldForwardProp } from '../utils/helper'

// Interface for `SimpleGridOptions`
interface SimpleGridOptions {
  minChildWidth?: ResponsiveValue<string | number> // Minimum child width
  columns?: ResponsiveValue<number> // Number of columns
}

// Main interface for `SimpleGridProps`
export interface SimpleGridProps
  extends Omit<GridProps, 'columns'>,
    SimpleGridOptions {}

// Function to convert numbers to px
function toPx(n: string | number) {
  return typeof n === 'number' ? `${n}px` : n
}

// Function to generate `grid-template-columns` based on `minChildWidth`
function widthToColumns(width: ResponsiveValue<string | number>) {
  return typeof width === 'object'
    ? Object.entries(width).reduce((acc, [key, value]) => {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        acc[key as keyof ResponsiveValue<string>] =
          `repeat(auto-fit, minmax(${toPx(value)}, 1fr))`
        return acc
      }, {} as ResponsiveValue<string>)
    : `repeat(auto-fit, minmax(${toPx(width)}, 1fr))`
}

// Function to generate `grid-template-columns` based on `columns`
function countToColumns(count: ResponsiveValue<number>) {
  return typeof count === 'object'
    ? Object.entries(count).reduce((acc, [key, value]) => {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        acc[key as keyof ResponsiveValue<string>] =
          `repeat(${value}, minmax(0, 1fr))`
        return acc
      }, {} as ResponsiveValue<string>)
    : `repeat(${count}, minmax(0, 1fr))`
}
const simpleGridPropsKeys: string[] = ['minChildWidth', 'columns']
// Styled component for `SimpleGrid`
const shouldForwardProp = createShouldForwardProp(simpleGridPropsKeys)
const StyledSimpleGrid = styled(Grid).withConfig({
  shouldForwardProp,
})<SimpleGridProps>`
  ${(props) => css`
    ${responsiveCss('grid-template-columns')({
      'grid-template-columns': props.minChildWidth
        ? widthToColumns(props.minChildWidth)
        : countToColumns(props.columns as number),
    })}
  `}
`

// Main `SimpleGrid` component
export const SimpleGrid = forwardRef<HTMLDivElement, SimpleGridProps>(
  function SimpleGrid(props, ref) {
    return (
      <StyledSimpleGrid
        ref={ref}
        {...props}
      />
    )
  }
)
