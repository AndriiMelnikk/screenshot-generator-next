import { Avatar, Box, Button, Table } from '@chakra-ui/react';

import s from './style.module.css';
import DrawerComponent from './drawer';
import { FiEdit } from 'react-icons/fi';
import LoaderComponent from '../ui/loader';
import { Profile } from '@/types/profile';
import { Dispatch, SetStateAction } from 'react';

type Props = {
  loding: boolean;
  profiles: Profile[];
  controlDrawer: {
    open: boolean;
    setOpen: (e: boolean) => void;
  };
  setCollbackDrawer?: Dispatch<SetStateAction<boolean>>;
};

const ProfilesTable: React.FC<Props> = ({ loding, profiles, controlDrawer, setCollbackDrawer }) => {
  if (loding) {
    return (
      <Box marginTop="40px">
        <LoaderComponent />
      </Box>
    );
  }
  return (
    <Table.ScrollArea borderWidth="1px" rounded="md">
      <Table.Root size="sm" stickyHeader>
        <Table.Header>
          <Table.Row bg="bg.subtle">
            <Table.ColumnHeader textAlign="center">Фото</Table.ColumnHeader>
            <Table.ColumnHeader textAlign="center">Імʼя</Table.ColumnHeader>
            <Table.ColumnHeader textAlign="center">Прізвище</Table.ColumnHeader>
            <Table.ColumnHeader textAlign="center">Редагувати</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {profiles.map((item) => (
            <Table.Row key={item.id}>
              <Table.Cell textAlign="center">
                <Avatar.Root shape="square" size="lg">
                  <Avatar.Fallback name="Dan Abramov" />
                  <Avatar.Image src={item.img} />
                </Avatar.Root>
              </Table.Cell>
              <Table.Cell textAlign="center">{item.name}</Table.Cell>
              <Table.Cell textAlign="center">{item.lastname}</Table.Cell>
              <Table.Cell className={s.td_svg} textAlign="center">
                <DrawerComponent
                  name={item.name}
                  lastname={item.lastname}
                  id={item.id}
                  img={item.img}
                  Btn={
                    <Button variant="outline" size="sm">
                      <FiEdit size="16px" />
                    </Button>
                  }
                  controlDrawer={{ open: controlDrawer.open, setOpen: controlDrawer.setOpen }}
                  setCollbackDrawer={setCollbackDrawer}
                />
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Table.ScrollArea>
  );
};

export default ProfilesTable;
