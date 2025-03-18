import { useEffect, useState } from "react";
import { getTopicList } from "../../services/topicsServices";
import { Link } from "react-router";
import './topics.scss'

function TopicsPage() {
  const [topics, settopic] = useState();

  useEffect(() => {
    const fetchAPI = async () => {
      const result = await getTopicList();
      settopic(result);
    }

    fetchAPI();
  }, [])

  return (
    <>
      <h2 className="topic-list">Danh sách chủ đề ôn luyện</h2>
      <table>
        <thead>
          <tr>
            <td>ID</td>
            <td>Chủ đề</td>
          </tr>
        </thead>
        <tbody>
          {topics && topics.map((topic) => (
            <tr key={topic.id}>
              <td>{topic.id}</td>
              <td>{topic.name}</td>
              <td><Link className="button" to={'/quiz/' + topic.id}> Làm bài</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default TopicsPage;