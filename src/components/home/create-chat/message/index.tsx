'use client';
import React, { useState } from 'react';

import { Box, Text, Center, SegmentGroup } from '@chakra-ui/react';

const Messages = () => {
  const [value, setValue] = useState<string | null>('Повідомлення');

  return (
    <Box>
      <Center>
        <SegmentGroup.Root value={value} onValueChange={(e) => setValue(e.value)}>
          <SegmentGroup.Indicator />
          <SegmentGroup.Items
            items={['Повідомлення', 'Переслене повідомлення', 'Встановити дату']}
          />
        </SegmentGroup.Root>
      </Center>
    </Box>
  );
};

export default Messages;
