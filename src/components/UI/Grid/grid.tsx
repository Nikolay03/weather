import React, { forwardRef } from 'react'
import styled, { css } from 'styled-components'
import { responsiveCss, ResponsiveValue } from '../utils/responsive'
import { Box, BoxOptions } from '../core'
import { createShouldForwardProp } from '../utils/helper'

export interface GridOptions {
  gridTemplateColumns?: ResponsiveValue<
    React.CSSProperties['gridTemplateColumns']
  >
  gridAutoFlow?: ResponsiveValue<React.CSSProperties['gridAutoFlow']>
  gridAutoRows?: ResponsiveValue<React.CSSProperties['gridAutoRows']>
  gridAutoColumns?: ResponsiveValue<React.CSSProperties['gridAutoColumns']>
  gridTemplateRows?: ResponsiveValue<React.CSSProperties['gridTemplateRows']>
  gridTemplateAreas?: ResponsiveValue<React.CSSProperties['gridTemplateAreas']>
  gridColumn?: ResponsiveValue<React.CSSProperties['gridColumn']>
  gridRow?: ResponsiveValue<React.CSSProperties['gridRow']>
  gap?: ResponsiveValue<React.CSSProperties['gap']>
  rowGap?: ResponsiveValue<React.CSSProperties['rowGap']>
  columnGap?: ResponsiveValue<React.CSSProperties['columnGap']>
  alignItems?: ResponsiveValue<React.CSSProperties['alignItems']>
  justifyItems?: ResponsiveValue<React.CSSProperties['justifyItems']>
  placeItems?: ResponsiveValue<React.CSSProperties['placeItems']>
  alignContent?: ResponsiveValue<React.CSSProperties['alignContent']>
  justifyContent?: ResponsiveValue<React.CSSProperties['justifyContent']>
  placeContent?: ResponsiveValue<React.CSSProperties['placeContent']>
}

const gridPropsKeys: string[] = [
  'gridTemplateAreas',
  'gridAutoColumns',
  'gridColumn',
  'gridRow',
  'gridAutoFlow',
  'gridAutoRows',
  'gridTemplateRows',
  'gridTemplateColumns',
  'gap',
  'rowGap',
  'columnGap',
  'alignItems',
  'justifyItems',
  'placeItems',
  'alignContent',
  'justifyContent',
  'placeContent',
]

export interface GridProps
  extends React.HTMLAttributes<HTMLDivElement>,
    GridOptions,
    BoxOptions {}
const shouldForwardProp = createShouldForwardProp(gridPropsKeys)
const StyledGrid = styled(Box).withConfig({
  shouldForwardProp,
})<GridOptions>`
  ${(props) => css`
    ${gridPropsKeys.map((prop) => responsiveCss(prop)(props))}
  `}
`

export const Grid = forwardRef<HTMLDivElement, GridProps>(
  function Grid(props, ref) {
    return (
      <StyledGrid
        ref={ref}
        display={'grid'}
        {...props}
      />
    )
  }
)
