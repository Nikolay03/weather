import React, { forwardRef } from 'react'
import styled, { css } from 'styled-components'
import { responsiveCss, ResponsiveValue } from '../utils/responsive'
import { createShouldForwardProp } from '../utils/helper'

export interface TextOptions {
  fontSize?: ResponsiveValue<React.CSSProperties['fontSize']>
  fontWeight?: ResponsiveValue<React.CSSProperties['fontWeight']>
  lineHeight?: ResponsiveValue<React.CSSProperties['lineHeight']>
  letterSpacing?: ResponsiveValue<React.CSSProperties['letterSpacing']>
  textAlign?: ResponsiveValue<React.CSSProperties['textAlign']>
  color?: ResponsiveValue<React.CSSProperties['color']>
  textTransform?: ResponsiveValue<React.CSSProperties['textTransform']>
  fontFamily?: ResponsiveValue<React.CSSProperties['fontFamily']>
  whiteSpace?: ResponsiveValue<React.CSSProperties['whiteSpace']>
  overflow?: ResponsiveValue<React.CSSProperties['overflow']>
  textOverflow?: ResponsiveValue<React.CSSProperties['textOverflow']>
  marginBottom?: ResponsiveValue<React.CSSProperties['marginBottom']>
}

const textPropsKeys: string[] = [
  'fontSize',
  'fontWeight',
  'lineHeight',
  'letterSpacing',
  'textAlign',
  'color',
  'textTransform',
  'fontFamily',
  'whiteSpace',
  'overflow',
  'textOverflow',
  'marginBottom',
]

export interface TextProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'color'>,
    TextOptions {
  as?: keyof JSX.IntrinsicElements
}

const shouldForwardProp = createShouldForwardProp(textPropsKeys)

const StyledText = styled.span.withConfig({
  shouldForwardProp,
})<TextOptions>`
  ${(props) => css`
    ${textPropsKeys.map((prop) => responsiveCss(prop)(props))}
  `}
`

export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  { as = 'p', ...props },
  ref
) {
  return (
    <StyledText
      ref={ref}
      as={as}
      {...props}
    />
  )
})
