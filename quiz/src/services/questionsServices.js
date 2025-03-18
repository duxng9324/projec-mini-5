import { get } from '../utils/request'

export const getQuestions = async (topicId) => {
    return await get(`questions?topicId=${topicId}`);
}
