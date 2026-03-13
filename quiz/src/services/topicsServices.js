import { get, post } from '../utils/request'

export const getTopicList = async () => {
    return await get(`topics`);
}

export const getTopic = async (id) => {
    return await get(`topics/${id}`);
}

export const createTopic = async (payload) => {
    return await post("topics", payload);
}