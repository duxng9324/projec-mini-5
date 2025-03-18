import { register, createUser } from "../../services/usersServices";
import { useNavigate } from "react-router-dom"
import './register.scss'

function Register() {
  const navigate = useNavigate();

  const randomToken = (n) => {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < n; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      result += characters[randomIndex];
    }
    return result;
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    const email = e.target.email.value.trim();
    const fullName = e.target.fullName.value.trim();
    const password = e.target.password.value;
    const verify = e.target.verify.value;

    const response = await register(email);
    console.log(response);

    if (response[0]) {
      alert("Email đã được sử dụng");
      return
    } else if (password !== verify) {
      alert("Mật khẩu không khớp!!!");
      return
    } else {
      createUser({
        fullName: fullName,
        email: email,
        password: password,
        token: randomToken(12),
      });
      alert("Đăng ký thành công!");
      e.target.reset();
      navigate("/login")
    }
  };

  return (
    <div className="register">
      <form onSubmit={handleRegister}>
        <table>
          <tbody>
            <tr>
              <td>Email</td>
              <td><input  type="email" name="email" placeholder="Email" required /></td>
            </tr>
            <tr>
              <td>Fullname</td>
              <td><input type="text" name="fullName" placeholder="Full name" required /></td>
            </tr>
            <tr>
              <td>Password</td>
              <td><input type="password" name="password" placeholder="Password" required /></td>
            </tr>
            <tr>
              <td>Verify password</td>
              <td><input type="password" name="verify" placeholder="Verify password" required /></td>
            </tr>
          </tbody>
        </table>
        <button className="button" type="submit">Đăng ký</button>
      </form>
    </div>
  );
}

export default Register;
