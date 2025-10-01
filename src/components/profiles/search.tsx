import { Input, InputGroup } from '@chakra-ui/react';
import { IoIosSearch } from 'react-icons/io';

const SearchComponent = () => {
  return (
    <InputGroup startElement={<IoIosSearch />}>
      <Input placeholder="Імʼя або прізвище" type="text" />
    </InputGroup>
  );
};

export default SearchComponent;
