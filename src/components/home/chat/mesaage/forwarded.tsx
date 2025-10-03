import { Box, Flex, For } from '@chakra-ui/react';
import AvatarComponent from './avatar';
import HeaderComponent from './header';
import ContentComponent from './content';

import { RiArrowGoForwardLine } from 'react-icons/ri';
import { MessageType } from '@/app/(home)/page';

interface Props {
  forwarded?: MessageType[];
}

const ForwardedComponent: React.FC<Props> = ({ forwarded }) => {
  return (
    <>
      <Flex alignItems="center" color="gray.500">
        <Box as="span" mr="5px" ml="-3px" mb="-3px">
          <RiArrowGoForwardLine size="15px" />
        </Box>
        {forwarded?.length} пересланих повідомлень
      </Flex>
      <For each={forwarded}>
        {(item, index) => (
          <div key={index}>
            <Flex gap="0" align="flex-start" pb="15px">
              <Box flex="0 0 32px">
                {item.user && <AvatarComponent user={item.user} forwarded />}
              </Box>

              <Flex flex="1" direction="column" gap="6px">
                <HeaderComponent
                  user={item.user}
                  timeAgo={item.timeAgo}
                  reading={item.reading}
                  time={item.time}
                  forwarded
                />
                <ContentComponent text={item.text} img={item.img} forwarded user={!item.user} />
              </Flex>
            </Flex>
          </div>
        )}
      </For>
    </>
  );
};

export default ForwardedComponent;
