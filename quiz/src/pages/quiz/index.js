import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { getTopic } from "../../services/topicsServices";
import { getQuestions } from "../../services/questionsServices";
import Cookie from "js-cookie"
import { creatQuiz } from "../../services/responsesServices";
import './quiz.scss'

function Quiz() {
    const { id } = useParams();
    const [topic, setTopic] = useState(null);
    const [loading, setLoading] = useState(true);
    const [questions, setQuestions] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchAPI = async () => {
            try {
                setLoading(true);
                const responseTopic = await getTopic(id);
                setTopic(responseTopic);
                const responseQuestions = await getQuestions(id);
                setQuestions(responseQuestions);
            } catch (error) {
                console.error("Lỗi khi tải dữ liệu:", error);
                setTopic(null);
                setQuestions([])
            } finally {
                setLoading(false);
            }
        };

        fetchAPI();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        let answers = [];

        for (let i = 0; i < e.target.elements.length; i++) {
            if (e.target.elements[i].checked)
                answers.push({
                    "questionId": parseInt(e.target.elements[i].name),
                    "answer": parseInt(e.target.elements[i].value)
                })
        }

        let option = {
            "userId": parseInt(Cookie.get("id")),
            "topicId": parseInt(id),
            "answers": answers
        }

        const response = await creatQuiz(option);
        navigate("/result/"+response.id)
    }

    if (loading) {
        return <h2>Đang tải...</h2>;
    }

    return (
        <>
            <h2>Bài Quiz chủ đề: {topic.name}</h2>
            <form onSubmit={handleSubmit}>
                {questions.map((item, index) => (
                    <div className="quiz-question__item" key={item.id}>
                        <p className="question">Câu {index + 1}: {item.question}</p>
                        {item.answers.map((itemAns, indexAns) => (
                            <div className="answer" key={indexAns}>
                                <input type="radio" id={`quiz-${index}-${indexAns}`} name={item.id} value={indexAns} />
                                <label htmlFor={`quiz-${index}-${indexAns}`}>{itemAns}</label>
                            </div>
                        ))}
                    </div>
                ))}
                <button className="button" type="submit">Nội bài</button>
            </form>
        </>
    );
}

export default Quiz;
