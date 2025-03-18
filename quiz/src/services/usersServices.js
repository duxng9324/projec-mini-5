import {get, post} from '../utils/request';

export const createUser = async (options) => {
    return await post('users', options);
}

export const login = async (email, password) => {
    return await get(`users?email=${email}&password=${password}`);
}

export const register = async (email) => {
    return await get(`users?email=${email}`);
}