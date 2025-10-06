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
      <Text
        fontWeight="bold"
        color="blue.500"
        fontSize="14px"
        mt={forwarded ? '0px' : '-5px'}
        letterSpacing="-0.9px"
      >
        {user.nikname}
        {timeAgo && (
          <Box as="span" ml="10px" fontWeight="400" color="gray.500">
            {timeAgo}
          </Box>
        )}
      </Text>

      <Flex gap="4px" align="flex-start" mt="-2px" mr="-3px">
        {reading != 'undefined' && (
          <Text mt="2px">
            {reading == 'y' ? (
              <svg
                width="16"
                height="16"
                fill="none"
                aria-hidden="true"
                className="vkuiIcon vkuiIcon--16 vkuiIcon--w-16 vkuiIcon--h-16 vkuiIcon--check_double_outline_16"
                display="block"
                style={{ fill: 'rgb(59,130,220)' }}
              >
                <path
                  // fill="currentColor"
                  fillRule="evenodd"
                  d="M10.782 4.721a.75.75 0 0 1 0 1.06l-6 6a.75.75 0 0 1-1.06 0l-2.502-2.5A.75.75 0 0 1 2.28 8.22l1.971 1.97 5.47-5.469a.75.75 0 0 1 1.06 0zm4.248 0a.75.75 0 0 1 0 1.06l-6 6a.75.75 0 1 1-1.06-1.06l6-6a.75.75 0 0 1 1.06 0"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              <svg
                width="16"
                height="16"
                fill="currentColor"
                aria-hidden="true"
                className="vkuiIcon vkuiIcon--16 vkuiIcon--w-16 vkuiIcon--h-16 vkuiIcon--check_outline_16"
                display="block"
                style={{ fill: 'rgb(59,130,220)' }}
              >
                <path
                  fillRule="evenodd"
                  d="M12.782 4.721a.75.75 0 0 1 0 1.06l-6 6a.75.75 0 0 1-1.06 0l-2.502-2.5A.75.75 0 0 1 4.28 8.22l1.971 1.97 5.47-5.469a.75.75 0 0 1 1.06 0Z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </Text>
        )}
        {time && (
          <Text fontSize="12px" color="gray.500">
            {time}
          </Text>
        )}
      </Flex>
    </Flex>
  );
};

export default HeaderComponent;
