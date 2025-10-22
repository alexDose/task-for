import {memo} from 'react';
import {UserType} from '../types';
import {User} from './User';

type PropsType = {
  users: UserType[];
};

export const UsersList = memo(({users}: PropsType) => {
  return (
    <>
      {users.map(el => <User key={el.id} id={el.id} name={el.name} />)}
    </>
  );
});
