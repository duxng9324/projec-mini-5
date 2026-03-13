import { useState } from "react";
import "./create-quiz.scss";
import { createQuestion } from "../../services/questionsServices";
import { createTopic } from "../../services/topicsServices";

const defaultAnswer = () => ({ text: "", correct: false });
const defaultQuestion = () => ({
  text: "",
  answers: [defaultAnswer(), defaultAnswer()],
  multiCorrect: false,
});

const CreateQuiz = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState([defaultQuestion()]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTitle = (e) => setTitle(e.target.value);
  const handleDescription = (e) => setDescription(e.target.value);

  const handleQuestionText = (idx, value) => {
    setQuestions((qs) =>
      qs.map((q, i) => (i === idx ? { ...q, text: value } : q)),
    );
  };
  const handleMultiCorrect = (idx, value) => {
    setQuestions((qs) =>
      qs.map((q, i) =>
        i === idx
          ? {
              ...q,
              multiCorrect: value,
              answers: q.answers.map((a) => ({ ...a, correct: false })),
            }
          : q,
      ),
    );
  };
  const handleAnswerText = (qIdx, aIdx, value) => {
    setQuestions((qs) =>
      qs.map((q, i) =>
        i === qIdx
          ? {
              ...q,
              answers: q.answers.map((a, j) =>
                j === aIdx ? { ...a, text: value } : a,
              ),
            }
          : q,
      ),
    );
  };
  const handleAnswerCorrect = (qIdx, aIdx, checked) => {
    setQuestions((qs) =>
      qs.map((q, i) => {
        if (i !== qIdx) return q;
        if (q.multiCorrect) {
          return {
            ...q,
            answers: q.answers.map((a, j) =>
              j === aIdx ? { ...a, correct: checked } : a,
            ),
          };
        } else {
          return {
            ...q,
            answers: q.answers.map((a, j) => ({
              ...a,
              correct: j === aIdx ? checked : false,
            })),
          };
        }
      }),
    );
  };
  const addAnswer = (qIdx) => {
    setQuestions((qs) =>
      qs.map((q, i) =>
        i === qIdx ? { ...q, answers: [...q.answers, defaultAnswer()] } : q,
      ),
    );
  };
  const removeAnswer = (qIdx, aIdx) => {
    setQuestions((qs) =>
      qs.map((q, i) =>
        i === qIdx
          ? { ...q, answers: q.answers.filter((_, j) => j !== aIdx) }
          : q,
      ),
    );
  };
  const addQuestion = () => {
    setQuestions((qs) => [...qs, defaultQuestion()]);
  };
  const removeQuestion = (idx) => {
    setQuestions((qs) => (qs.length > 1 ? qs.filter((_, i) => i !== idx) : qs));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {    
      const topic = await createTopic({name: title})

      if (!topic) {
        throw new Error("Lỗi khi tạo topic")
        return;
      }

      for (const q of questions) {
        const answerTexts = q.answers.map((a) => a.text);
        let correctAnswer;
        if (q.multiCorrect) {
          correctAnswer = q.answers
            .map((a, idx) => (a.correct ? idx : null))
            .filter((idx) => idx !== null);
        } else {
          correctAnswer = q.answers.findIndex((a) => a.correct);
        }

        const payload = {
          topicId: topic.id,
          question: q.text,
          answers: answerTexts,
          correctAnswer,
        };
        await createQuestion(payload);
      }
      setMessage("Tạo bài kiểm tra thành công!");
      setTitle("");
      setDescription("");
      setQuestions([defaultQuestion()]);
    } catch (err) {
      setMessage("Có lỗi xảy ra khi lưu quiz: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-quiz-container">
      <h1>Tạo bài kiểm tra</h1>
      <form onSubmit={handleSubmit} className="create-quiz-form">
        <div className="form-group">
          <label>Tiêu đề</label>
          <input
            type="text"
            value={title}
            onChange={handleTitle}
            required
            placeholder="Nhập tiêu đề bài kiểm tra"
          />
        </div>
        <div className="form-group">
          <label>Mô tả</label>
          <textarea
            value={description}
            onChange={handleDescription}
            placeholder="Nhập mô tả (không bắt buộc)"
          />
        </div>
        <hr style={{ margin: "2rem 0" }} />
        <h2>Danh sách câu hỏi</h2>
        {questions.map((q, qIdx) => (
          <div className="question-block" key={qIdx}>
            <div className="question-header">
              <span>Câu hỏi {qIdx + 1}</span>
              <button
                type="button"
                className="btn-remove"
                onClick={() => removeQuestion(qIdx)}
                disabled={questions.length === 1}
              >
                Xóa
              </button>
            </div>
            <input
              type="text"
              className="question-input"
              value={q.text}
              onChange={(e) => handleQuestionText(qIdx, e.target.value)}
              placeholder="Nhập nội dung câu hỏi"
              required
            />
            <div className="multi-correct-toggle">
              {/* <label>
                <input
                  type="checkbox"
                  checked={q.multiCorrect}
                  onChange={(e) => handleMultiCorrect(qIdx, e.target.checked)}
                />
                Cho phép nhiều đáp án đúng
              </label> */}
            </div>
            <div className="answers-list">
              {q.answers.map((a, aIdx) => (
                <div className="answer-item" key={aIdx}>
                  <input
                    type="text"
                    value={a.text}
                    onChange={(e) =>
                      handleAnswerText(qIdx, aIdx, e.target.value)
                    }
                    placeholder={`Đáp án ${aIdx + 1}`}
                    required
                  />
                  <label className="correct-checkbox">
                    <input
                      type={q.multiCorrect ? "checkbox" : "radio"}
                      name={`correct-${qIdx}`}
                      checked={a.correct}
                      onChange={(e) =>
                        handleAnswerCorrect(qIdx, aIdx, e.target.checked)
                      }
                    />
                    Đúng
                  </label>
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => removeAnswer(qIdx, aIdx)}
                    disabled={q.answers.length <= 2}
                  >
                    Xóa
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="btn-add"
                onClick={() => addAnswer(qIdx)}
              >
                + Thêm đáp án
              </button>
            </div>
          </div>
        ))}
        <button
          type="button"
          className="btn-add-question"
          onClick={addQuestion}
        >
          + Thêm câu hỏi
        </button>
        <button type="submit" className="btn-create" disabled={loading}>
          {loading ? "Đang lưu..." : "Tạo bài kiểm tra"}
        </button>
      </form>
      {message && <div className="success-message">{message}</div>}
    </div>
  );
};

export default CreateQuiz;
