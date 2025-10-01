'use client';

import { Button, CloseButton, Drawer, Portal } from '@chakra-ui/react';
import FormCreateProfile from './form-create-profile';
import { AiOutlineUserDelete } from 'react-icons/ai';
import { Dispatch, SetStateAction, useState } from 'react';
import { deleteProfile } from '@/services/profile';

type Props = {
  id?: string;
  img?: string;
  name?: string;
  lastname?: string;
  Btn: React.ReactElement;
  setCollbackDrawer?: Dispatch<SetStateAction<boolean>>;
};

const DrawerComponent: React.FC<Props> = ({ id, img, name, lastname, Btn, setCollbackDrawer }) => {
  const [open, setOpen] = useState(false);

  const removeProfile = async () => {
    if (id && img) {
      await deleteProfile({ id, old_img: img });
      setOpen(false);
      if (setCollbackDrawer) setCollbackDrawer((el) => !el);
    }
  };
  return (
    <Drawer.Root open={open} onOpenChange={(e) => setOpen(e.open)} size="md">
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
              <FormCreateProfile
                name={name}
                lastname={lastname}
                id={id}
                img={img}
                controlDrawer={setOpen}
                setCollbackDrawer={setCollbackDrawer}
              />
            </Drawer.Body>
            <Drawer.Footer>
              {id && (
                <Button variant="surface" colorPalette="red" onClick={removeProfile}>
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
