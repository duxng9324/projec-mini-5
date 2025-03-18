import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { getAnswers } from "../../services/responsesServices";
import { getQuestions } from "../../services/questionsServices";
import './result.scss'

function Result() {
    const { id } = useParams();
    const [results, setResults] = useState([]);
    const [correct, setCorrect] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchAPI = async () => {
            const responseAnswers = await getAnswers(id);
            const responseQuestions = await getQuestions(responseAnswers.topicId);

            let resultFinal = [];

            for (let i = 0; i < responseQuestions.length; i++) {
                resultFinal.push({
                    ...responseQuestions[i],
                    ...responseAnswers.answers.find(item => item.questionId === Number(responseQuestions[i].id))
                })
            }

            let n = 0;

            for(let i = 0; i < resultFinal.length; i++){
                if(resultFinal[i].answer === resultFinal[i].correctAnswer){
                    n += 1;
                }
            }

            setResults(resultFinal);
            setCorrect(n);
        }

        fetchAPI();
    }, [id])

    const handleClick = () =>{
        navigate(`/quiz/${results[0].topicId}`);
    }

    return (
        <>
            <h2>Kết quả: {(correct/results.length).toFixed(2)*100}% câu trả lời đúng</h2> 
            <div className="result">
                {results && results.map((item, index) => (
                    <>
                        <div className="result__item" key={index}>
                            <p className="question">
                                Câu {index + 1}: {item.question} 
                                {item.answer === item.correctAnswer ? (
                                    <>
                                        <span className="result__tag result__tag--true "> Đúng</span>
                                    </>
                                ) :
                                    (
                                        <>
                                            <span className="result__tag result__tag--false "> Sai</span>
                                        </>
                                    )}
                            </p>

                            {item.answers.map((itemAns, indexAns) => {
                                let checked = false;
                                let className = ""

                                if(item.correctAnswer === indexAns){
                                    className += " result__item--result"
                                }

                                if(item.answer === indexAns){
                                    checked = true;
                                    className += " result__item--selected"
                                }

                                return (
                                    <div key={indexAns} className="answer">
                                        <input type="radio" checked={checked} disabled/>
                                        <label className={className}>{itemAns}</label>
                                    </div>
                                )
                            })}
                        </div>
                    </>
                ))}
            </div>
            <button className="button" onClick={handleClick}>Làm lại</button>
        </>
    )
}

export default Result;