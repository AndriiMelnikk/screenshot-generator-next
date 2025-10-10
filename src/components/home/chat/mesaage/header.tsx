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

  console.log(time)
  return (

    <Flex justify="space-between" align="flex-start">
      { user.view ?
      <Text
        fontWeight={500}
        color="#2A5885"
        fontSize="14px"
        lineHeight="1.35"
        mt={forwarded ? '0px' : '0'}
      >
        {user.nikname}
        {timeAgo && (
          <Box as="span" ml="10px" fontWeight={400} color="#99A2AD" fontSize="12px" lineHeight="1">
            {timeAgo}
          </Box>
        )} 
      </Text>
      : <div></div>
      }

      <Flex gap="4px" align="flex-start" mt="0" mr="0">

        {(reading === 'y')  &&(
          <Text mt="2px">
            <svg width="16" height="16" aria-hidden="true" style={{ fill: '#2A5885', display: 'block' }}>
              <path fillRule="evenodd" d="M10.782 4.721a.75.75 0 0 1 0 1.06l-6 6a.75.75 0 0 1-1.06 0l-2.502-2.5A.75.75 0 0 1 2.28 8.22l1.971 1.97 5.47-5.469a.75.75 0 0 1 1.06 0zm4.248 0a.75.75 0 0 1 0 1.06l-6 6a.75.75 0 1 1-1.06-1.06l6-6a.75.75 0 0 1 1.06 0" clipRule="evenodd" />
            </svg>
          </Text>
        )}
        {time && (
          <Text fontSize="12px" color="#99A2AD" lineHeight="1">
            {time}
          </Text>
        )}
      </Flex>
    </Flex>
  );
};

export default HeaderComponent;
