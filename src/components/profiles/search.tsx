'use client';

import { Input, InputGroup } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { IoIosSearch } from 'react-icons/io';

interface Props {
  search: string;
  serSearch: (val: string) => void;
}

const SearchComponent: React.FC<Props> = ({ search, serSearch }) => {
  const [localValue, setLocalValue] = useState(search);

  useEffect(() => {
    const timeout = setTimeout(() => {
      serSearch(localValue);
    }, 400);

    return () => clearTimeout(timeout);
  }, [localValue, serSearch]);

  return (
    <InputGroup startElement={<IoIosSearch />}>
      <Input
        placeholder="Імʼя або прізвище"
        type="text"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
      />
    </InputGroup>
  );
};

export default SearchComponent;
