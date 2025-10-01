'use client';

import {
  Avatar,
  Button,
  Center,
  FileUpload,
  Flex,
  Input,
  Stack,
  useFileUploadContext,
} from '@chakra-ui/react';
import { useEffect, useState, useRef, Dispatch, SetStateAction } from 'react';
import { LuFileImage } from 'react-icons/lu';
import { RiDeleteBin5Line } from 'react-icons/ri';
import { createProfile } from '@/services/create-profile';
import { toaster } from '../ui-settings/toaster';
import { toPng } from 'html-to-image';

type Props = {
  id?: string;
  img?: string;
  name?: string;
  lastname?: string;
  controlDrawer: (e: boolean) => void;
  setCollbackDrawer?: Dispatch<SetStateAction<boolean>>;
};

type PropsUpload = {
  file: File | null;
  setFile: (files: File) => void;
  img?: string;
  name?: string;
  lastname?: string;
  ref?: any;
};

const FileUploadList: React.FC<PropsUpload> = ({ file, setFile, name, lastname, ref, img }) => {
  const fileUpload = useFileUploadContext();
  const files = fileUpload.acceptedFiles;

  useEffect(() => {
    setFile(files[0]);
  }, [files]);

  if (!file)
    return (
      <Avatar.Root colorPalette="orange" boxSize="150px" ref={ref}>
        <Avatar.Fallback
          name={[name, lastname].filter(Boolean).join(' ') || 'A M'}
          fontSize="4xl"
        />
        {img && <Avatar.Image src={img} />}
      </Avatar.Root>
    );

  return (
    <FileUpload.ItemGroup display="flex" flexWrap="wrap" gap={4}>
      <Center width="100%">
        {files.map((file) => (
          <FileUpload.Item
            key={file.name}
            file={file}
            w="150px"
            h="150px"
            borderRadius="50%"
            overflow="hidden"
            p={0}
            m={0}
            boxShadow="md"
          >
            <FileUpload.ItemPreviewImage objectFit="cover" w="100%" h="100%" />
          </FileUpload.Item>
        ))}
      </Center>
    </FileUpload.ItemGroup>
  );
};

const FormCreateProfile: React.FC<Props> = (props) => {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(props.name || '');
  const [lastname, setLastname] = useState(props.lastname || '');
  const [img, setImg] = useState(props.img || '');
  const [file, setFile] = useState<File | null>(null);
  const ref = useRef(null);

  const handleCreateProfile = async () => {
    setLoading(true);
    try {
      let img_file = file;
      if (!file) {
        if (!ref.current) return;
        const dataUrl = await toPng(ref.current, { quality: 1.0 });

        const blob = await (await fetch(dataUrl)).blob();
        img_file = new File([blob], `screenshot-${Date.now()}.png`, { type: 'image/png' });
      }

      const res = await createProfile({ name, lastname, img: img_file });

      toaster.create({
        description: res.message,
        type: 'success',
        closable: true,
      });

      props.controlDrawer(false);

      if (props.setCollbackDrawer) {
        props.setCollbackDrawer((e) => !e);
      }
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

  const removeImg = () => {
    setImg('');
    setFile(null);
  };

  return (
    <Stack gap="3">
      <Center>
        <Stack gap="3">
          <FileUpload.Root accept="image/*" maxFiles={1}>
            <Center width="100%">
              <FileUploadList
                file={file}
                setFile={setFile}
                name={name}
                lastname={lastname}
                ref={ref}
                img={img}
              />
            </Center>

            <FileUpload.HiddenInput />
            <Flex gap="4">
              <FileUpload.Trigger asChild>
                <Button variant="outline" size="sm">
                  <LuFileImage />
                  {props.id ? 'Змінити' : 'Завантажити'}
                </Button>
              </FileUpload.Trigger>

              {props.id && (
                <Button variant="surface" size="sm" colorPalette="red" onClick={removeImg}>
                  <RiDeleteBin5Line />
                  Видалити
                </Button>
              )}
            </Flex>
          </FileUpload.Root>
        </Stack>
      </Center>

      <Input
        value={name}
        placeholder="Ім'я"
        variant="outline"
        onChange={(e) => setName(e.target.value)}
      />
      <Input
        value={lastname}
        placeholder="Прізивище"
        variant="outline"
        onChange={(e) => setLastname(e.target.value)}
      />

      <Button onClick={handleCreateProfile} loading={loading}>
        Зберегти
      </Button>
    </Stack>
  );
};

export default FormCreateProfile;

// const handleDownload = async () => {
//   if (!ref.current) return;

//   try {
// const dataUrl = await toPng(ref.current, { quality: 1.0 });

//     const link = document.createElement('a');
//     link.download = 'my-block.png';
//     link.href = dataUrl;
//     link.click();
//   } catch (err) {
//     console.error('Помилка при створенні зображення:', err);
//   }
// };

//  const handleDownload = async () => {
//     if (!ref.current) return;

//     try {
//       const dataUrl = await toPng(ref.current, { quality: 1.0 });

//       await saveAvarat(dataUrl);
//     } catch (err) {
//       console.error('Помилка при створенні зображення:', err);
//     }
//   };
