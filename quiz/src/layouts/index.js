import { NavLink, Outlet, useNavigate } from "react-router-dom";
import './layout-defaut.scss';
import Cookie from "js-cookie"


function LayoutDefaut() {
    const token = Cookie.get("token");
    const navigate = useNavigate();

    const handleLogout = () => {
        Cookie.remove("id");
        Cookie.remove("email");
        Cookie.remove("fullName");
        Cookie.remove("token");
        navigate("/")
    }

    return (
        <div className="layout-defaut">
            <header className="layout-defaut__header">
                <NavLink to="/" className="logo">Quiz</NavLink>
                {token ? (
                    <>
                        <NavLink to="/">Home</NavLink>
                        <NavLink to="/topics">Topics</NavLink>
                        <NavLink to="/answers">Answers</NavLink>
                        <NavLink to="/create-quiz">Create quiz</NavLink>
                        <a href="/quiz" className="logout" onClick={handleLogout}>Logout</a>
                    </>
                ) : (
                    <>
                        <NavLink to="/login">Đăng nhập</NavLink>
                        <NavLink to="/register">Đăng ký</NavLink>
                    </>
                )}

            </header>
            <main className="layout-defaut__main">
                <Outlet />
            </main>
            <footer className="layout-defaut__footer">
                <div>CopyRight @2025 by xxx</div>
            </footer>
        </div>
    );
}

export default LayoutDefaut;