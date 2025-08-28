import React, { forwardRef } from 'react'
import styled, { css } from 'styled-components'
import { Box, BoxOptions } from '@components/UI'
import {
  responsiveCss,
  ResponsiveValue,
} from '@components/UI/utils/responsive.ts'
import { createShouldForwardProp } from '@components/UI/utils/helper.ts'

export interface GridItemProps
  extends React.HTMLAttributes<HTMLDivElement>,
    BoxOptions {
  gridArea?: ResponsiveValue<React.CSSProperties['gridArea']>
  colSpan?: ResponsiveValue<number | 'auto'>
  rowSpan?: ResponsiveValue<number | 'auto'>
  gridColumnStart?: ResponsiveValue<React.CSSProperties['gridColumnStart']>
  gridColumnEnd?: ResponsiveValue<React.CSSProperties['gridColumnEnd']>
  gridRowStart?: ResponsiveValue<React.CSSProperties['gridRowStart']>
  gridRowEnd?: ResponsiveValue<React.CSSProperties['gridRowEnd']>
  gridColumn?: ResponsiveValue<React.CSSProperties['gridColumn']>
  gridRow?: ResponsiveValue<React.CSSProperties['gridRow']>
}
const gridItemPropsKeys: string[] = [
  'gridArea',
  'colSpan',
  'rowSpan',
  'gridColumnStart',
  'gridColumnEnd',
  'gridRowStart',
  'gridRowEnd',
  'gridColumn',
  'gridRow',
]

const shouldForwardProp = createShouldForwardProp(gridItemPropsKeys)

function spanFn(
  value?: ResponsiveValue<number | 'auto'>
): ResponsiveValue<string> | undefined {
  if (!value) return

  const format = (val: number | 'auto') =>
    val === 'auto' ? 'auto' : `span ${val} / span ${val}`

  if (typeof value === 'object') {
    const result: Record<string, string> = {}
    for (const key in value) {
      const val = value[key as keyof typeof value]
      if (val != null) result[key] = format(val)
    }
    return result
  }

  return format(value)
}

const StyledGridItem = styled(Box).withConfig({
  shouldForwardProp,
})<GridItemProps>`
  ${(props) => css`
    ${responsiveCss('grid-column')({
      'grid-column': spanFn(props.colSpan),
    })}
    ${responsiveCss('grid-row')({
      'grid-row': spanFn(props.rowSpan),
    })}
    
    ${responsiveCss('gridArea')(props)}
    ${responsiveCss('gridColumn')(props)}
    ${responsiveCss('gridColumnStart')(props)}
    ${responsiveCss('gridColumnEnd')(props)}
    ${responsiveCss('gridRowStart')(props)}
    ${responsiveCss('gridRowEnd')(props)}
    ${responsiveCss('gridRow')(props)}
  `}
`

export const GridItem = forwardRef<HTMLDivElement, GridItemProps>(
  function GridItem(props, ref) {
    return (
      <StyledGridItem
        ref={ref}
        {...props}
      />
    )
  }
)
