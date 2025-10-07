'use client';
import React, { useState } from 'react';

import { Box, Button, Flex, Input } from '@chakra-ui/react';
import { DateType, MessageType } from '@/app/(home)/page';
import { Profile } from '@/types/profile';
import { toaster } from '@/components/ui-settings/toaster';

type Props = {
  addMessage: (message: MessageType | DateType) => void;
  sheet: (any | MessageType)[];
};

const CompnentData: React.FC<Props> = ({ addMessage, sheet }) => {
  const [value, setValue] = useState('');

  const add = () => {
    if (!sheet) {
      toaster.create({
        description: 'Оберіть лист',
        type: 'error',
        closable: true,
      });
      return;
    }
    addMessage({ type: 'date', text: value });
  };
  return (
    <>
      <Flex direction="column" gap="20px" mb="20px">
        <Input value={value} onChange={(e) => setValue(e.target.value)} placeholder="24 червня" />
      </Flex>
      <Button onClick={add}>Додати повідомлення</Button>
    </>
  );
};

export default CompnentData;
