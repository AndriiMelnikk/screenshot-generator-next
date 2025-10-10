import { Button, CloseButton, createListCollection, Drawer, Grid, Portal } from '@chakra-ui/react';
import ChagheProfilesTable from './chaghe-profiles-table';
import { Profile } from '@/types/profile';
import SelectProfile from '@/components/ui/selectProfile';

type PropsDrawerComponent = {
  selection: Profile[];
  setSelection: (user: Profile[]) => void;
};
type Props = {
  selection: Profile[];
  setSelection: (user: Profile[]) => void;
  setSelectedProfile: (user: string) => void;
  mainProfile?: string | null;
  setMainProfile?: (user: string | null) => void;
};

const DrawerComponent: React.FC<PropsDrawerComponent> = ({ selection, setSelection }) => {
  return (
    <Drawer.Root size="md">
      <Drawer.Trigger asChild>
        <Button variant="outline" size="sm">
          Обрати профілі
        </Button>
      </Drawer.Trigger>
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Header>
              <Drawer.Title>Оберіть профілі з якими будете працювати</Drawer.Title>
            </Drawer.Header>
            <Drawer.Body>
              <ChagheProfilesTable setSelection={setSelection} selection={selection} />
            </Drawer.Body>
            <Drawer.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
};

const ChagheProfiles: React.FC<Props> = ({ selection, setSelection, setSelectedProfile, mainProfile, setMainProfile }) => {
  const members = createListCollection({
    items: selection,
    itemToString: (item) => item.name,
    itemToValue: (item) => JSON.stringify(item),
  });
  return (
    <Grid templateColumns="1fr 1fr 200px" gap="6" alignItems="flex-end">
      <SelectProfile members={members} setSelectedProfile={setSelectedProfile} title="Профіль відправника" />
      <SelectProfile members={members} setSelectedProfile={(val) => setMainProfile && setMainProfile(val)} title="Головний профіль (без статусу)" />
      <DrawerComponent selection={selection} setSelection={setSelection} />
    </Grid>
  );
};

export default ChagheProfiles;
