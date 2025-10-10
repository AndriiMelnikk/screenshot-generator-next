'use client';
import React, { useState } from 'react';

import { Button, ButtonGroup, Flex, Input } from '@chakra-ui/react';
import { DateType, MessageType } from '@/app/(home)/page';
import { toaster } from '@/components/ui-settings/toaster';

type Props = {
  addMessage: (message: MessageType | DateType) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  sheet: (any | MessageType)[];
    removeMessage: () => void;
};

const CompnentData: React.FC<Props> = ({ addMessage, sheet ,removeMessage}) => {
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
      <ButtonGroup size="sm">
        <Button onClick={add}>Додати повідомлення</Button>
        <Button colorPalette="red" variant="outline" onClick={removeMessage}>Видалити останнє повідомлення</Button>
      </ButtonGroup>
    </>
  );
};

export default CompnentData;
