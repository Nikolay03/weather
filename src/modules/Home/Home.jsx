import { Box, Flex, Grid, GridItem } from '@components/UI'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { loadWeatherAction } from '@/modules/Home/actions'
import { bgByCondition, imgByCondition } from '@/modules/Home/utils.ts'
import LeftSide from '@/modules/Home/components/LeftSide.jsx'
import RightSide from '@/modules/Home/components/RightSide.jsx'

const Home = () => {
  const dispatch = useDispatch()
  const { data } = useSelector((s) => s.weather || {})

  useEffect(() => {
    dispatch(loadWeatherAction({ q: 'Tashkent' }))
  }, [])

  const bg = bgByCondition[data?.condition]
  const img = imgByCondition[data?.condition]

  return (
    <Box
      w='100%'
      minHeight='100vh'
      p={{ xs: '16px', md: '32px' }}
      bg={bg}
      color='#fff'
      overflow='hidden'
    >
      <Flex justify='center'>
        <Grid
          borderRadius='0px'
          w='100%'
          boxShadow={'0 8px 25px rgba(0, 0, 0, 0.2)'}
          overflow={'hidden'}
          backgroundImage={`url(${img})`}
          backgroundSize={'cover'}
          backgroundPosition={'center'}
          maxWidth='1200px'
          gridTemplateColumns={{ xs: '1fr', md: '2fr 1fr' }}
        >
          {/* Левая часть */}
          <GridItem>
            <LeftSide data={data} />
          </GridItem>

          <GridItem>
            <RightSide data={data} />
          </GridItem>
        </Grid>
      </Flex>
    </Box>
  )
}

export default Home
