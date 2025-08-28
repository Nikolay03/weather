import React, { forwardRef } from 'react'
import styled, { css } from 'styled-components'
import {
  responsiveCss,
  ResponsiveValue,
  shorthandMap,
} from '@components/UI/utils/responsive.ts'
import { createShouldForwardProp } from '@components/UI/utils/helper.ts'

const fullProps = [
  'background',
  'backgroundColor',
  'backgroundPosition',
  'containerName',
  'margin',
  'padding',
  'backgroundImage',
  'boxShadow',
  'overflowX',
  'position',
  'backgroundRepeat',
  'justifyContent',
  'flex',
  'alignItems',
  'display',
  'width',
  'height',
  'maxWidth',
  'maxHeight',
  'minWidth',
  'minHeight',
  'paddingTop',
  'paddingRight',
  'paddingBottom',
  'paddingLeft',
  'marginTop',
  'backgroundSize',
  'marginRight',
  'marginBottom',
  'marginLeft',
  'order',
  'border',
  'borderRadius',
  'borderColor',
  'boxSizing',
  'overflow',
  'textAlign',
  'top',
  'right',
  'bottom',
  'left',
  'zIndex',
] as const

export interface BoxOptions {
  containerMedia?: boolean
  containerName?: ResponsiveValue<React.CSSProperties['containerName']>
  background?: ResponsiveValue<React.CSSProperties['background']>
  backgroundColor?: ResponsiveValue<React.CSSProperties['backgroundColor']>
  backgroundSize?: ResponsiveValue<React.CSSProperties['backgroundSize']>
  backgroundImage?: ResponsiveValue<React.CSSProperties['backgroundImage']>
  margin?: ResponsiveValue<React.CSSProperties['margin']>
  padding?: ResponsiveValue<React.CSSProperties['padding']>
  boxShadow?: ResponsiveValue<React.CSSProperties['boxShadow']>
  position?: ResponsiveValue<React.CSSProperties['position']>
  justifyContent?: ResponsiveValue<React.CSSProperties['justifyContent']>
  alignItems?: ResponsiveValue<React.CSSProperties['alignItems']>
  display?: ResponsiveValue<React.CSSProperties['display']>
  width?: ResponsiveValue<React.CSSProperties['width']>
  overflowX?: ResponsiveValue<React.CSSProperties['overflowX']>
  height?: ResponsiveValue<React.CSSProperties['height']>
  maxWidth?: ResponsiveValue<React.CSSProperties['maxWidth']>
  maxHeight?: ResponsiveValue<React.CSSProperties['maxHeight']>
  backgroundRepeat?: ResponsiveValue<React.CSSProperties['backgroundRepeat']>
  minWidth?: ResponsiveValue<React.CSSProperties['minWidth']>
  flex?: ResponsiveValue<React.CSSProperties['flex']>
  minHeight?: ResponsiveValue<React.CSSProperties['minHeight']>
  paddingTop?: ResponsiveValue<React.CSSProperties['paddingTop']>
  paddingRight?: ResponsiveValue<React.CSSProperties['paddingRight']>
  paddingBottom?: ResponsiveValue<React.CSSProperties['paddingBottom']>
  paddingLeft?: ResponsiveValue<React.CSSProperties['paddingLeft']>
  marginTop?: ResponsiveValue<React.CSSProperties['marginTop']>
  marginRight?: ResponsiveValue<React.CSSProperties['marginRight']>
  marginBottom?: ResponsiveValue<React.CSSProperties['marginBottom']>
  marginLeft?: ResponsiveValue<React.CSSProperties['marginLeft']>
  border?: ResponsiveValue<React.CSSProperties['border']>
  borderColor?: ResponsiveValue<React.CSSProperties['borderColor']>
  borderRadius?: ResponsiveValue<React.CSSProperties['borderRadius']>
  boxSizing?: ResponsiveValue<React.CSSProperties['boxSizing']>
  overflow?: ResponsiveValue<React.CSSProperties['overflow']>
  backgroundPosition?: ResponsiveValue<
    React.CSSProperties['backgroundPosition']
  >
  order?: ResponsiveValue<React.CSSProperties['order']>
  textAlign?: ResponsiveValue<React.CSSProperties['textAlign']>
  top?: ResponsiveValue<React.CSSProperties['top']>
  right?: ResponsiveValue<React.CSSProperties['right']>
  bottom?: ResponsiveValue<React.CSSProperties['bottom']>
  left?: ResponsiveValue<React.CSSProperties['left']>
  zIndex?: ResponsiveValue<React.CSSProperties['zIndex']>

  // short
  bg?: ResponsiveValue<React.CSSProperties['background']>
  m?: ResponsiveValue<React.CSSProperties['margin']>
  mt?: ResponsiveValue<React.CSSProperties['marginTop']>
  mr?: ResponsiveValue<React.CSSProperties['marginRight']>
  mb?: ResponsiveValue<React.CSSProperties['marginBottom']>
  ml?: ResponsiveValue<React.CSSProperties['marginLeft']>
  mx?: ResponsiveValue<React.CSSProperties['margin']>
  my?: ResponsiveValue<React.CSSProperties['margin']>
  p?: ResponsiveValue<React.CSSProperties['padding']>
  pt?: ResponsiveValue<React.CSSProperties['paddingTop']>
  pr?: ResponsiveValue<React.CSSProperties['paddingRight']>
  pb?: ResponsiveValue<React.CSSProperties['paddingBottom']>
  pl?: ResponsiveValue<React.CSSProperties['paddingLeft']>
  px?: ResponsiveValue<React.CSSProperties['padding']>
  py?: ResponsiveValue<React.CSSProperties['padding']>
  justify?: ResponsiveValue<React.CSSProperties['justifyContent']>
  w?: ResponsiveValue<React.CSSProperties['width']>
  h?: ResponsiveValue<React.CSSProperties['height']>
  d?: ResponsiveValue<React.CSSProperties['display']>
  align?: ResponsiveValue<React.CSSProperties['alignItems']>
  shadow?: ResponsiveValue<React.CSSProperties['boxShadow']>
  pos?: ResponsiveValue<React.CSSProperties['position']>
}

export interface BoxProps
  extends React.HTMLAttributes<HTMLDivElement>,
    BoxOptions {
  as?: keyof JSX.IntrinsicElements
}

const boxPropsKeys: string[] = [
  ...Object.keys(shorthandMap),
  'containerMedia',
  ...fullProps,
]

const shouldForwardProp = createShouldForwardProp(boxPropsKeys)

const StyledBox = styled.div.withConfig({ shouldForwardProp })<BoxProps>`
  ${(props) =>
    props.containerMedia &&
    css`
      container-type: inline-size;
    `};
  ${(props) => css`
    ${fullProps.map((prop) => responsiveCss(prop)(props))}
    ${Object.keys(shorthandMap).map((prop) => responsiveCss(prop)(props))}
  `}
`

export const Box = forwardRef<HTMLDivElement, BoxProps>(function Box(
  { ...props },
  ref
) {
  return (
    <StyledBox
      ref={ref}
      {...props}
    />
  )
})
