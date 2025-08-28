import React, { forwardRef } from 'react'
import styled, { css } from 'styled-components'
import { responsiveCss, ResponsiveValue } from '../utils/responsive'
import { Box, BoxOptions } from '../core'
import { createShouldForwardProp } from '../utils/helper'

export interface FlexOptions {
  alignItems?: ResponsiveValue<React.CSSProperties['alignItems']>
  justifyContent?: ResponsiveValue<React.CSSProperties['justifyContent']>
  flexWrap?: ResponsiveValue<React.CSSProperties['flexWrap']>
  flexDirection?: ResponsiveValue<React.CSSProperties['flexDirection']>
  flexBasis?: ResponsiveValue<React.CSSProperties['flexBasis']>
  gap?: ResponsiveValue<React.CSSProperties['gap']>
  flexGrow?: ResponsiveValue<React.CSSProperties['flexGrow']>
  flexShrink?: ResponsiveValue<React.CSSProperties['flexShrink']>
}

const flexPropsKeys: string[] = [
  'alignItems',
  'justifyContent',
  'flexWrap',
  'flexDirection',
  'flexBasis',
  'gap',
  'flexGrow',
  'flexShrink',
]

export interface FlexProps
  extends React.HTMLAttributes<HTMLDivElement>,
    FlexOptions,
    BoxOptions {}

const shouldForwardProp = createShouldForwardProp(flexPropsKeys)

const StyledFlex = styled(Box).withConfig({
  shouldForwardProp,
})<FlexOptions>`
  ${(props) => css`
    ${flexPropsKeys.map((prop) => responsiveCss(prop)(props))}
  `}
`

export const Flex = forwardRef<HTMLDivElement, FlexProps>(
  function Flex(props, ref) {
    return (
      <StyledFlex
        ref={ref}
        display={'flex'}
        {...props}
      />
    )
  }
)
