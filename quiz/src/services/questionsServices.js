import { get, post } from '../utils/request'

export const getQuestions = async (topicId) => {
    return await get(`questions?topicId=${topicId}`);
}

export const createQuestion = async (payload) => {
    return await post("questions", payload);
}