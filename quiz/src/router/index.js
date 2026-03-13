import LayoutDefaut from "../layouts";
import AnswersPage from "../pages/answers";
import HomePage from "../pages/home";
import TopicsPage from "../pages/topics";
import Login from "../pages/login";
import Register from "../pages/register";
import PrivateRouters from "../components/PrivateRouters";
import Quiz from "../pages/quiz";
import Result from "../pages/result";
import CreateQuiz from "../pages/create-quiz";

export const router = [
    {
        path: "/",
        element: <LayoutDefaut/>,
        children: [
            {
                path: "/",
                element: <HomePage/>
            },
            {
                path: "login",
                element: <Login/>
            },
            {
                path: "register",
                element: <Register/>
            },
            {
                element: <PrivateRouters/>,
                children: [
                    {
                        path: "answers",
                        element: <AnswersPage/>
                    },
                    {
                        path: "/quiz/:id",
                        element: <Quiz/>
                    },
                    {
                        path: "/result/:id",
                        element: <Result/>
                    },
                    {
                        path: "topics",
                        element: <TopicsPage/>
                    },
                    {
                        path: "create-quiz",
                        element: <CreateQuiz/>
                    }
                ]
            }
        ]
    }
]