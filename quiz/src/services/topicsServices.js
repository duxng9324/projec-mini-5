import { get } from '../utils/request'

export const getTopicList = async () => {
    return await get(`topics`);
}

export const getTopic = async (id) => {
    return await get(`topics/${id}`);
}