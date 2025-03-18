import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import './login.scss'
import { login } from "../../services/usersServices";

function Login() {
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const email = e.target.userName.value.trim();
    const password = e.target.password.value;

    const response = await login(email, password)
    console.log(response);

    if (response.length > 0) {

      Cookies.set("id", response[0].id, { expires: 1, secure: true });
      Cookies.set("fullName", response[0].fullName, { expires: 1, secure: true });
      Cookies.set("email", response[0].email, { expires: 1, secure: true });
      Cookies.set("token", response[0].token, { expires: 1, secure: true });

      navigate("/");
    } else {
      alert("Sai tài khoản hoặc mật khẩu");
    }
  };

  return (
    <div className="login">
      <h2 className="login--title">Login quiz</h2>
      <div>
        <form onSubmit={handleLogin}>
          <table className="login__table">
            <tbody>
              <tr>
                <td><div className="user-name">Username: </div></td>
                <td><input className="user-name__input" type="email" name="userName" placeholder="Email" required /></td>
              </tr>
              <tr>
                <td><div className="password">Password: </div></td>
                <td><input className="password__input" type="password" name="password" placeholder="Password" required /></td>
              </tr>
            </tbody>
          </table>
          <button type="submit" className="button">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
