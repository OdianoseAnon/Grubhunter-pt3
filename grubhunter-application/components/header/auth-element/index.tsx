import { useSession, signIn, signOut } from 'next-auth/react';
import Link from 'next/link';
import { Button } from '../../button';
import styles from './index.module.css';

export const AuthElement = () => {
  const { data: session, status } = useSession();

  if (status === 'authenticated' && session?.user) {
    return (
      <div className={styles.root}>
        <p className={styles.name}>Hi, {session.user.name}</p>
        <nav>
          <Link href={`/list/${session.user.fdlst_private_userId}`}>
            <Button variant="outline">Your Wish List</Button>
          </Link>
          <Button variant="blue" clickHandler={() => signOut()}>Sign Out</Button>
        </nav>
      </div>
    );
  }

  return (
    <div className={styles.root}>
      <Button variant="blue" clickHandler={() => signIn('github')}>Sign In</Button>
    </div>
  );
};