export const createShouldForwardProp = (excludedProps: string[]) => {
  const propKeys = new Set(excludedProps)

  return (prop: string) => {
    const shouldForward = !propKeys.has(prop)
    return shouldForward
  }
}
