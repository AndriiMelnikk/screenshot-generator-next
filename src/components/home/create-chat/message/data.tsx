'use client';
import React, { useState } from 'react';

import { Box, Button, Flex, Input } from '@chakra-ui/react';
import { DateType, MessageType } from '@/app/(home)/page';

type Props = {
  addMessage: (message: MessageType | DateType) => void;
  // value: MessageType | DateType | undefined;
  // setValue: React.Dispatch<React.SetStateAction<MessageType | DateType | undefined>>;
};

const CompnentData: React.FC<Props> = ({ addMessage }) => {
  const [value, setValue] = useState('');

  const add = () => {
    addMessage({ type: 'date', text: value });
  };
  return (
    <Flex direction="column" gap="20px">
      <Input value={value} onChange={(e) => setValue(e.target.value)} placeholder="24 червня" />

      <Button onClick={add}>Додати повідомлення</Button>
    </Flex>
  );
};

export default CompnentData;
