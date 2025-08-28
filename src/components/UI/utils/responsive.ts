import { css } from 'styled-components'
import { kebabCase } from 'lodash'
import { breakpoints } from '@/const/breakpoint'

export type ResponsiveValue<T> =
  | T
  | { xs?: T; sm?: T; md?: T; lg?: T; xl?: T; xll?: T; xxl?: T }

const toPx = (value: string | number) =>
  typeof value === 'number' ? `${value}px` : value

export const shorthandMap: Record<string, string | string[]> = {
  bg: 'background',
  m: 'margin',
  mt: 'margin-top',
  mr: 'margin-right',
  mb: 'margin-bottom',
  ml: 'margin-left',
  mx: ['margin-left', 'margin-right'],
  my: ['margin-top', 'margin-bottom'],
  p: 'padding',
  pt: 'padding-top',
  pr: 'padding-right',
  pb: 'padding-bottom',
  pl: 'padding-left',
  w: 'width',
  h: 'height',
  d: 'display',
  px: ['padding-left', 'padding-right'],
  py: ['padding-top', 'padding-bottom'],
  justify: 'justify-content',
  align: 'align-items',
  direction: 'flex-direction',
  shadow: 'box-shadow',
  pos: 'position',
}

export const responsiveCss = (prop: string) => (props: any) => {
  const mappedProp = shorthandMap[prop] || prop
  const value = props[prop]

  const containerMedia = props.containerMedia
  const useContainer =
    typeof props.containerName === 'string' && !containerMedia
  const name = props.containerName

  if (typeof value === 'string' || typeof value === 'number') {
    if (Array.isArray(mappedProp)) {
      return css`
        ${mappedProp.map((p) => `${kebabCase(p)}: ${toPx(value)};`).join('\n')}
      `
    }
    return css`
      ${kebabCase(mappedProp)}: ${toPx(value)};
    `
  }

  if (value && typeof value === 'object') {
    return css`
      ${value.xs &&
      (Array.isArray(mappedProp)
        ? mappedProp
            .map((p) => `${kebabCase(p)}: ${toPx(value.xs)};`)
            .join('\n')
        : `${kebabCase(mappedProp)}: ${toPx(value.xs)};`)}

      ${Object.entries(breakpoints)
        .map(([key, bp]) => {
          const v = (value as any)[key]
          if (v === undefined) return ''

          const inner = Array.isArray(mappedProp)
            ? mappedProp.map((p) => `${kebabCase(p)}: ${toPx(v)};`).join('\n')
            : `${kebabCase(mappedProp)}: ${toPx(v)};`

          return useContainer
            ? `@container ${name} (min-width: ${bp}) { ${inner} }`
            : `@media (min-width: ${bp}) { ${inner} }`
        })
        .join('\n')}
    `
  }

  return null
}
