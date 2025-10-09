'use client';

import { cleanCachImg, countImg } from '@/services/uploadImg';
import { Button } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { toaster } from '../ui-settings/toaster';

const CleanCash = () => {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    countImg()
      .then((res) => {
        setCount(res);
      })
      .catch((err: unknown) => {
        const message = err instanceof Error ? err.message : 'Сталася невідома помилка';

        toaster.create({
          description: message,
          type: 'error',
          closable: true,
        });
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const cleanCash = async () => {
    try {
      setLoading(true);
      const res = await cleanCachImg();
      await countImg().then((res) => {
        setCount(res);
      });

      toaster.create({
        description: res.message,
        type: 'success',
        closable: true,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Сталася невідома помилка';

      toaster.create({
        description: message,
        type: 'error',
        closable: true,
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <Button loading={loading} onClick={cleanCash}>
      Почитити кеш ({count} файла)
    </Button>
  );
};

export default CleanCash;
