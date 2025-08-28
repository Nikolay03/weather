import React from 'react'
import { Box, Flex, SimpleGrid, Text } from '@components/UI'

const Details = ({ data }) => {
  console.warn(data)
  return (
    <div>
      <Text
        as='p'
        color={'#fff'}
      >
        Weather Details
      </Text>
      <SimpleGrid
        gap={20}
        mt={'35px'}
      >
        <Flex
          justify='space-between'
          gap={20}
        >
          <Box color='#B0BEC5'>Cloudy</Box>
          <Box>{data?.clouds ?? 0}%</Box>
        </Flex>
        <Flex
          justify='space-between'
          mt='8px'
        >
          <Box color='#B0BEC5'>Humidity</Box>
          <Box>{data?.humidity ?? 0}%</Box>
        </Flex>
        <Flex
          justify='space-between'
          mt='8px'
        >
          <Box color='#B0BEC5'>Wind</Box>
          <Box>{data?.windKmh ?? 0} km/h</Box>
        </Flex>
        <Flex
          justify='space-between'
          mt='8px'
        >
          <Box color='#B0BEC5'>Rain</Box>
          <Box>{data?.rainMm ?? 0} mm</Box>
        </Flex>
      </SimpleGrid>
    </div>
  )
}

export default Details
