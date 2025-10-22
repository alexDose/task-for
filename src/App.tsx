import {Fragment, useCallback, useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {createUser, plusUserCount} from './store/actions';
import {CustomButton, UsersCountValue, UsersList} from './components';
import {generateRandomName} from './utils';
import {selectUsers, selectUsersCount} from './store/selectors';
import {v1} from 'uuid';

const DELAY = 500;

export const App = () => {
  const dispatch = useDispatch();

  const users = useSelector(selectUsers);
  const usersCount = useSelector(selectUsersCount);

  const [isAddNewUser, setIsAddNewUser] = useState<boolean>(false);

  useEffect(() => {
    console.log('do1')
    let timeoutId = setTimeout(() => {
      console.log('effect1')
      setIsAddNewUser(false);
    }, DELAY);
    return () => {
      console.log('clear')
      clearTimeout(timeoutId);}
  }, [users.length]);

  useEffect(() => {
    console.log('do2')
    if (users.length > 0 && isAddNewUser) {
      console.log('ef2')
      dispatch(plusUserCount());
    }
  }, [dispatch, users.length, isAddNewUser]);

  const handleClick = useCallback((): void => {
    dispatch(createUser({id: v1(), name: generateRandomName()}));

    setIsAddNewUser(true);
  }, [dispatch]);

  return (
    <Fragment>
      <UsersCountValue usersCount={usersCount} />

      <CustomButton
        title="Click Me"
        isButtonDisabled={isAddNewUser}
        onClick={handleClick}
      />

      <UsersList users={users} />
    </Fragment>
  );
};
