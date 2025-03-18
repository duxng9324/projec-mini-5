import { get } from "../utils/request"

export const getAnswersByUserId = async (userId) =>{
    return await get(`responses?userId=${userId}`)
}