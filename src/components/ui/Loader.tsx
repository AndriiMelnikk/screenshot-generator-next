import { AbsoluteCenter, Box, Spinner } from '@chakra-ui/react';

const LoaderComponent = () => (
  <Box position="relative" h="100%">
    <AbsoluteCenter>
      <Spinner size="md" />
    </AbsoluteCenter>
  </Box>
);

export default LoaderComponent;
