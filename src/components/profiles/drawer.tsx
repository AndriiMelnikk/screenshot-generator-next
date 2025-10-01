import { Button, CloseButton, Drawer, Portal } from '@chakra-ui/react';
import { FiEdit } from 'react-icons/fi';
import FormCreateProfile from './form-create-profile';
import { AiOutlineUserDelete } from 'react-icons/ai';

type Props = {
  id?: string;
  img?: string;
  name?: string;
  lastname?: string;
  Btn: React.ReactElement;
};

const DrawerComponent: React.FC<Props> = ({ id, img, name, lastname, Btn }) => {
  return (
    <Drawer.Root size="md">
      <Drawer.Trigger asChild>{Btn}</Drawer.Trigger>
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Header>
              <Drawer.Title>
                Профіль: {[name, lastname].filter(Boolean).join(' ') || 'Створити профіль'}
              </Drawer.Title>
            </Drawer.Header>
            <Drawer.Body>
              <FormCreateProfile name={name} lastname={lastname} id={id} img={img} />
            </Drawer.Body>
            <Drawer.Footer>
              {id && (
                <Button variant="surface" colorPalette="red">
                  <AiOutlineUserDelete />
                  Видалити
                </Button>
              )}
            </Drawer.Footer>
            <Drawer.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
};

export default DrawerComponent;
