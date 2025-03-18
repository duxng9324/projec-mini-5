import { useEffect, useState } from "react";
import { getAnswersByUserId } from "../../services/answersServices";
import Cookie from "js-cookie"
import { getTopicList } from "../../services/topicsServices";
import { Link } from "react-router"

function AnswersPage() {
    const [answers, setAnswers] = useState([]);
    const userId = Cookie.get("id")

    useEffect(() => {
        const fetchAPI = async () => {
            const responseAnswers = await getAnswersByUserId(userId);
            const responseTopics = await getTopicList();

            let result = [];

            for (let i = 0; i < responseAnswers.length; i++) {
                result.push({
                    ...responseTopics.find(item => Number(item.id) === responseAnswers[i].topicId),
                    ...responseAnswers[i]
                })
            }
            setAnswers(result.reverse());
        }

        fetchAPI();
    }, [userId])

    return (
        <div>
            <h2>Danh sách chủ đề</h2>
            <table>
                <thead>
                    <tr>
                        <td>ID</td>
                        <td>Tên chủ đề</td>
                    </tr>
                </thead>
                <tbody>
                    {answers && answers.map((answers) => (
                        <tr key={answers.id}>
                            <td>{answers.id}</td>
                            <td>{answers.name}</td>
                            <td><Link className="button" to={'/result/' + answers.id}>Xem chi tiết</Link></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default AnswersPage;