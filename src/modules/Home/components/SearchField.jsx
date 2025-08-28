import styled from 'styled-components'
import { FiSearch } from 'react-icons/fi'
import { Box } from '@components/UI'

const BTN_W = 80
const BTN_H = 80

const Form = styled.form`
  position: relative;
  margin-bottom: 25px;
  padding-right: ${BTN_W}px;
  height: ${BTN_H - 30}px;
  display: flex;
  align-items: center;
`

const Input = styled.input`
  width: 100%;
  background: transparent;
  color: #ffffff;
  font-size: 16px;
  padding: 0 0 10px 0;
  border: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.7);

  &::placeholder {
    color: rgba(255, 255, 255, 0.7);
  }

  &:focus {
    outline: none;
    border-bottom: 1px solid #ffffff;
  }
`

const Button = styled(Box)`
  position: absolute;
  top: -40px;
  right: -40px;
  width: ${BTN_W}px;
  height: ${BTN_H}px;
  display: flex;
  align-items: center;
  justify-content: center;

  background: #e1f5fe;
  border: none;
  cursor: pointer;

  &:hover {
    background: #d0efff;
  }
`

const SearchField = ({ submit, query, setQuery }) => (
  <Form onSubmit={submit}>
    <Input
      type='text'
      placeholder='Another location'
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
    <Button
      width={{ xs: 1, md: 2 }}
      type='submit'
      as={'button'}
    >
      <FiSearch
        size={22}
        color='#000'
        strokeWidth={2}
      />
    </Button>
  </Form>
)

export default SearchField
