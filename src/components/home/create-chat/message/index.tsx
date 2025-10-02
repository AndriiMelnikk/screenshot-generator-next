'use client';
import React, { Dispatch, SetStateAction, useState } from 'react';

import { Box, Center, SegmentGroup } from '@chakra-ui/react';
import CompnentData from './data';
import CompnentMessages from './messages';
import CompnentForwarded from './forwarded';
import { DateType, MessageType } from '@/app/(home)/page';
import { toaster } from '@/components/ui-settings/toaster';

type Props = {
  selectedSheet: number;
  setSheet: Dispatch<SetStateAction<(MessageType | DateType)[][]>>;
};

const Messages: React.FC<Props> = ({ selectedSheet, setSheet }) => {
  const [box, setBox] = useState<'Повідомлення' | 'Переслене повідомлення' | 'Встановити дату'>(
    'Повідомлення'
  );

  const addMessage = (message: MessageType | DateType) => {
    if (selectedSheet >= 0)
      setSheet((prevSheets) =>
        prevSheets.map((sheet, index) =>
          index === selectedSheet ? [...(sheet ?? []), message] : sheet
        )
      );
    else {
      toaster.create({
        description: 'Оберіть лист',
        type: 'error',
        closable: true,
      });
    }
  };

  return (
    <Box>
      <Center>
        <SegmentGroup.Root
          value={box}
          onValueChange={(e) => {
            const allowedValues = [
              'Повідомлення',
              'Переслене повідомлення',
              'Встановити дату',
            ] as const;
            if (e.value && allowedValues.includes(e.value as (typeof allowedValues)[number])) {
              setBox(e.value as (typeof allowedValues)[number]);
            }
          }}
        >
          <SegmentGroup.Indicator />
          <SegmentGroup.Items
            items={['Повідомлення', 'Переслене повідомлення', 'Встановити дату']}
          />
        </SegmentGroup.Root>
      </Center>

      <Box mt="30px">
        {box === 'Повідомлення' && <CompnentMessages />}
        {box === 'Переслене повідомлення' && <CompnentForwarded />}
        {box === 'Встановити дату' && <CompnentData addMessage={addMessage} />}
      </Box>
    </Box>
  );
};

export default Messages;
