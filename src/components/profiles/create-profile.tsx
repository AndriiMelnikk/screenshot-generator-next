'use client';

import { useState } from 'react';
import { Button } from '@chakra-ui/react';
import { MdAdd } from 'react-icons/md';
import DrawerComponent from './drawer';

const CreateProfileComponent = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <DrawerComponent
        controlDrawer={{ open, setOpen }}
        Btn={
          <Button colorPalette="green" variant="surface">
            <MdAdd />
            Створити профіль
          </Button>
        }
      />
    </>
  );
};

export default CreateProfileComponent;
