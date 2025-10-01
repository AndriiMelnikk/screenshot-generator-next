import { Button } from '@chakra-ui/react';
import { MdAdd } from 'react-icons/md';
import DrawerComponent from './drawer';

const CreateProfileComponent = () => {
  return (
    <>
      <DrawerComponent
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
