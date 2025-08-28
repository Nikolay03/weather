import { Box, Flex, SimpleGrid } from '@components/UI'
import styled from 'styled-components'
import React, { useState } from 'react'
import { loadWeatherAction } from '@/modules/Home/actions.ts'
import { useDispatch } from 'react-redux'
import { UZ_REGIONS } from '@/const/const.ts'
import SearchField from '@/modules/Home/components/SearchField'
import Details from '@/modules/Home/components/Details'

const Glass = styled(Flex)`
  background: rgba(0, 0, 0, 0.25);
`

const Wrapper = styled.div`
  color: rgba(255, 255, 255, 0.7);
`

const CityButton = styled.button`
  display: block;
  text-align: left;
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  padding: 6px 0;
  cursor: pointer;
  font-size: 16px;

  &:hover {
    color: #fff;
  }
`
const RightSide = ({ data }) => {
  const dispatch = useDispatch()
  const [query, setQuery] = useState('Tashkent')

  const submit = (e) => {
    e.preventDefault()
    if (!query.trim()) return
    dispatch(loadWeatherAction({ q: query.trim() }))
  }

  const quickPick = (name) => {
    setQuery(name)
    dispatch(loadWeatherAction({ q: name }))
  }
  return (
    <Glass
      p={'40px'}
      minHeight='100%'
      minWidth={280}
      display='flex'
      flexDirection='column'
    >
      <SearchField
        submit={submit}
        query={query}
        setQuery={setQuery}
      />

      <Wrapper>
        <SimpleGrid gap={15}>
          {UZ_REGIONS.map((city) => (
            <CityButton
              key={city}
              onClick={() => quickPick(city)}
            >
              {city}
            </CityButton>
          ))}
        </SimpleGrid>

        <Box
          h='1px'
          bg='rgba(255, 255, 255, 0.7)'
          my='35px'
        />
        <Details data={data} />

        <Box
          h='1px'
          bg='rgba(255, 255, 255, 0.7)'
          mt='25px'
        />
      </Wrapper>
    </Glass>
  )
}

export default RightSide
