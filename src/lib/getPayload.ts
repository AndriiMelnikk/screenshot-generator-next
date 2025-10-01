import { JWT_SECRET } from '@/constants/storage';
import { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

interface Res {
  id: string;
  name: string;
  exp: number;
}

const getPayload: (req: NextRequest) => Promise<Res> = async (req: NextRequest) => {
  const authHeader = req.headers.get('authorization');
  const accessToken = authHeader?.split(' ')[1];

  const secretKey = new TextEncoder().encode(JWT_SECRET);
  const { payload } = await jwtVerify(accessToken!, secretKey);

  return {
    id: payload.id as string,
    name: payload.name as string,
    exp: payload.exp as number,
  };
};

export default getPayload;
