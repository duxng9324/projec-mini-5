import { post, get } from '../utils/request'

export const creatQuiz = async (option) => {
    return await post(`responses`, option);
}

export const getAnswers = async (id) => {
    return await get(`responses/${id}`)
}