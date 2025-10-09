'use client';

import { countImg } from '@/services/uploadImg';
import { Button } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { toaster } from '../ui-settings/toaster';

const CleanCash = () => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    countImg()
      .then((res) => {
        console.log(res);
        setCount(res);
      })
      .catch((err: unknown) => {
        const message = err instanceof Error ? err.message : 'Сталася невідома помилка';

        toaster.create({
          description: message,
          type: 'error',
          closable: true,
        });
      });
  }, []);
  return <Button>Почитити кеш ({count} файла)</Button>;
};

export default CleanCash;
