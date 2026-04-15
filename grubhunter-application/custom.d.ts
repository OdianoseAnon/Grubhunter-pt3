import { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      fdlst_private_userId?: string;
    } & DefaultSession['user'];
  }
}

declare module '*.css';