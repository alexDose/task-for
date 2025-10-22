import {RootStoreType} from '../index';
import {UserType} from '../../types';


export const selectUsers = (state: RootStoreType): UserType[] => state.usersData.users;
