import {memo} from 'react';
import {UserType} from '../types';

export const User = memo(({id, name}: UserType) => {
  return (
    <div>
      <div>Name: {name}</div>
      <div>Id: {id}</div>
    </div>
  );
});
