import { Box, Flex, For, Text } from '@chakra-ui/react';
import AvatarComponent from './avatar';
import HeaderComponent from './header';
import ContentComponent from './content';
import { MessageType } from '@/app/(home)/page';

interface Props {
  forwarded?: MessageType[];
}

const ForwardedComponent: React.FC<Props> = ({ forwarded }) => {
  return (
    <>
      <Flex alignItems="center" color="gray.500" mt="6px">
        <Box as="span" ml="-2px">
          <svg
            width="16"
            height="16"
            fill="currentColor"
            aria-hidden="true"
            className="AttachWallNew__icon vkuiIcon vkuiIcon--16 vkuiIcon--w-16 vkuiIcon--h-16 vkuiIcon--repost_outline_16"
            display="block"
            style={{ fill: 'rgb(113, 113, 122)' }}
          >
            <path d="M13.788 4.544 10.99 2.148a.6.6 0 0 0-.99.456V4.25H6.863l-.23.001a4.75 4.75 0 0 0-4.632 4.632L2 9.113v.024l.001.23a4.75 4.75 0 0 0 4.632 4.632l.23.001h3.387a.75.75 0 1 0 0-1.5H6.67A3.25 3.25 0 0 1 3.5 9.124l.001-.205a3.25 3.25 0 0 1 3.374-3.17H10v1.646a.6.6 0 0 0 .99.456l2.798-2.396a.6.6 0 0 0 0-.912Z" />
          </svg>
        </Box>
        <Text fontSize="12px">
          {forwarded?.length}
          {forwarded?.length && forwarded.length <= 1
            ? ' переслане повідомленя'
            : ' пересланих повідомлень'}
        </Text>
      </Flex>
      <For each={forwarded}>
        {(item, index) => (
          <div key={index}>
            <Flex gap="0" align="flex-start" pb="0px" pl="6px" mt="5px" mb="10px">
              <Box flex="0 0 32px" ml="0px">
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
                <Box ml="-37px" maxWidth="320px" mt="-8px">
                  <ContentComponent text={item.text} img={item.img} forwarded user={!item.user} />
                </Box>
              </Flex>
            </Flex>
          </div>
        )}
      </For>
    </>
  );
};

export default ForwardedComponent;
