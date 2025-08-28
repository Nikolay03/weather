import { Flex, Text } from '@components/UI'
import styled from 'styled-components'
import { iconMap } from '@/modules/Home/utils.ts'
import { format } from 'date-fns'

function formatWeatherDate(ts) {
  return format(new Date(ts), "HH:mm - EEEE, dd MMM ''yy")
}

const Weather = styled.p`
  color: #fff;
`

const Temp = styled(Text)`
  color: #fff;
  font-weight: 500;
  line-height: 0.7;
`

const LeftSide = ({ data }) => {
  const weatherIcon = iconMap[data?.condition ?? 'Clear']

  return (
    <Flex
      flexDirection={'column'}
      gap={50}
      p={{ xs: '24px', md: '30px 20px 30px 50px' }}
      h={'100%'}
    >
      <Weather>the.weather</Weather>

      <Flex
        mt='auto'
        gap={'25px'}
        align={{ xs: 'flex-start', xl: 'flex-end' }}
        flexDirection={{ xs: 'column', xl: 'row' }}
      >
        <Temp fontSize={{ xs: '80px', md: '120px' }}>
          {data?.tempC ?? '--'}&#176;
        </Temp>

        <Flex
          gap={25}
          align={{ xs: 'flex-start', sm: 'flex-end' }}
          flexDirection={{ xs: 'column', sm: 'row' }}
        >
          <Flex flexDirection='column'>
            <Text
              color={'#fff'}
              as='h3'
              fontSize={{ xs: '28px', md: '48px' }}
              fontWeight={'400'}
              m='0'
            >
              {data?.city ?? '—'}
            </Text>
            <Text
              color={'#fff'}
              whiteSpace={'nowrap'}
            >
              {data?.ts ? formatWeatherDate(data.ts) : ''}
            </Text>
          </Flex>
          <Flex
            flexDirection='column'
            align={{ xs: 'baseline', sm: 'center' }}
          >
            <Text
              as='i'
              color={'#fff'}
              fontSize={{ xs: '28px', md: '42px' }}
              className={`wi ${weatherIcon}`}
            />
            <Text color={'#fff'}>
              {data?.description ?? data?.condition ?? '—'}
            </Text>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  )
}

export default LeftSide
