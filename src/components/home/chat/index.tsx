import React from 'react';

import MessageComponent from '@/components/home/chat/mesaage';
import { Box, Flex, For } from '@chakra-ui/react';
import DateComponent from './date';
import { DateType, MessageType } from '@/app/(home)/page';

interface ChatProps {
  messages: (MessageType | DateType)[];
}

const Chat = React.forwardRef<HTMLDivElement, ChatProps>(({ messages }, ref) => {
  return (
    <Box overflow="scroll" height="80vh" width="100%" border="1px solid grey" borderRadius="30px">
      <div ref={ref}>
        <Flex
          gap="24px"
          flexDirection="column"
          zoom="0.8"
          width="587px"
          p="20px"
          pr="63px"
          backgroundColor="white"
        >
          <For each={messages}>
            {(item, index) =>
              item.type == 'message' ? (
                <div key={index}>
                  <MessageComponent {...item} />
                </div>
              ) : (
                <DateComponent text={item.text} />
              )
            }
          </For>
        </Flex>
      </div>
    </Box>
  );
});

Chat.displayName = 'Chat';

export default Chat;
