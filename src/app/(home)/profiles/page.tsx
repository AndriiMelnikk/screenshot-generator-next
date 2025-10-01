import { Button, Grid, Input, InputGroup, Text } from '@chakra-ui/react';
import ProfilesTable from '@/components/profiles/table';
import SearchComponent from '@/components/profiles/search';
import CreateProfileComponent from '@/components/profiles/create-profile';

export default function Profiles() {
  return (
    <>
      <Text textStyle="2xl" textAlign="center" margin="10px 0">
        Профілі
      </Text>
      <Grid templateColumns="1fr 200px" gap="6" margin="10px 0">
        <SearchComponent />
        <CreateProfileComponent />
      </Grid>
      <ProfilesTable />
    </>
  );
}
