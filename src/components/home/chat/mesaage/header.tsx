import { Box, Flex, Text } from '@chakra-ui/react';

interface Props {
  user: {
    id: string;
    nikname: string;
    img: string;
    view: boolean;
  };
  timeAgo?: string;
  reading?: string;
  time?: string;
  forwarded?: boolean;
}

const HeaderComponent: React.FC<Props> = ({ user, timeAgo, reading, time, forwarded }) => {
  return (
    <Flex justify="space-between" align="flex-start">
      {user.view ? (
        <Text
          fontWeight={700}
          color="#2A5885"
          fontSize="11px"
          mt={forwarded ? '0px' : '-2px'}
          ml={forwarded ? '-10px' : '-3px'}
        >
          {user.nikname}
          {timeAgo && (
            <Box as="span" ml="5px" fontWeight={400} color="#99A2AD" fontSize="12px" lineHeight="1">
              {timeAgo}
            </Box>
          )}
        </Text>
      ) : (
        <div></div>
      )}

      <Flex gap="3px" align="flex-start" mt="1px" mr="2px" position="relative">
        {reading === 'y' && user.view && (
          <Text mt="-1px" zoom="0.9">
            <svg
              width="16px"
              height="16px"
              aria-hidden="true"
              style={{ fill: '#2A5885', display: 'block' }}
            >
              <path
                fillRule="evenodd"
                d="M10.782 4.721a.75.75 0 0 1 0 1.06l-6 6a.75.75 0 0 1-1.06 0l-2.502-2.5A.75.75 0 0 1 2.28 8.22l1.971 1.97 5.47-5.469a.75.75 0 0 1 1.06 0zm4.248 0a.75.75 0 0 1 0 1.06l-6 6a.75.75 0 1 1-1.06-1.06l6-6a.75.75 0 0 1 1.06 0"
                clipRule="evenodd"
              />
            </svg>
          </Text>
        )}
        {time && (
          <Text
            fontSize="10px"
            color="#99A2AD"
            lineHeight="1"
            position={!user.view ? 'absolute' : 'relative'}
            top={!user.view ? '-5px' : '0'}
            right={!user.view ? '-2px' : '0'}
          >
            {time}
          </Text>
        )}
      </Flex>
    </Flex>
  );
};

export default HeaderComponent;
