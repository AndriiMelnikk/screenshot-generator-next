'use client';
import React, { Dispatch, SetStateAction, useState } from 'react';

import { Box, Center, SegmentGroup } from '@chakra-ui/react';
import CompnentData from './data';
import CompnenStandart from './standart';
import CompnentForwarded from './forwarded';
import { DateType, MessageType } from '@/app/(home)/page';
import { Profile } from '@/types/profile';

type Props = {
  sheets: (MessageType | DateType)[][];
  selectedSheet: number;
  selectedProfile: string | null;
  setSheet: Dispatch<SetStateAction<(MessageType | DateType)[][]>>;
  selection: Profile[];
  mainProfile?: string | null;
};

const Messages: React.FC<Props> = ({
  selectedSheet,
  setSheet,
  selectedProfile,
  sheets,
  selection,
  mainProfile = null,
}) => {
  const [box, setBox] = useState<'Повідомлення' | 'Переслене повідомлення' | 'Встановити дату'>(
    'Повідомлення'
  );

  let timeLastSheet;

  const profile: Profile = JSON.parse(selectedProfile || '{}');
  const mainSheet = sheets[selectedSheet];
  const lastSheet = sheets[sheets.length - 1] || [];
  const lastSheet_0 = sheets[sheets.length - 2] || [];

  if (lastSheet.length) {
    timeLastSheet = lastSheet[lastSheet.length - 1]?.time;
  } else if (lastSheet_0.length) {
    timeLastSheet = lastSheet_0[lastSheet_0.length - 1]?.time;
  }

  const addMessage = (message: MessageType | DateType, forwarded = false) => {
    setSheet((prevSheets) =>
      prevSheets.map((sheet, index) => {
        if (index !== selectedSheet) return sheet;

        if (sheet.length === 0) return [...sheet, message];

        if (!forwarded) return [...sheet, message];        

        const lastMessage = sheet[sheet.length - 1];

        if (lastMessage.type !== 'message' || message.type !== 'message') {
          return [...sheet, message];
        }

        if (lastMessage.user.id === message.user.id && !message.user?.view) {
          const updatedLastMessage: MessageType = {
            ...lastMessage,
            forwarded: [
              ...(lastMessage.forwarded || []),
              ...(message.forwarded ? [message.forwarded[0]] : []),
            ],
          };

          return [...sheet.slice(0, -1), updatedLastMessage];
        } else {
          const newMessage: MessageType = {
            ...message,
            forwarded: message.forwarded ? [message.forwarded[0]] : [],
          };

          return [...sheet, newMessage];
        }
      })
    );
  };

  const removeMessage =() =>{
     setSheet((prevSheets) => prevSheets.map((sheet, index) => {
       if (index !== selectedSheet) return sheet;

       return sheet.slice(0, -1)
     }))
  }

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
        {box === 'Повідомлення' && (
          <CompnenStandart
            addMessage={addMessage}
            removeMessage={removeMessage}
            profile={profile}
            sheet={mainSheet}
            timeLastSheet={timeLastSheet}
            mainProfile={mainProfile}
          />
        )}
        {box === 'Переслене повідомлення' && (
          <CompnentForwarded
            addMessage={addMessage}
               removeMessage={removeMessage}
            profile={profile}
            sheet={mainSheet}
            selection={selection}
            timeLastSheet={timeLastSheet}
            mainProfile={mainProfile}
          />
        )}
        {box === 'Встановити дату' && <CompnentData addMessage={addMessage} sheet={mainSheet}    removeMessage={removeMessage} />}
      </Box>
    </Box>
  );
};

export default Messages;
