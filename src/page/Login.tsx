import { useState } from "react";
import "./style/Login.css";
import { useNavigate } from "react-router-dom";
import { loginApi } from "../services/authService";


const Login = () => {
  const [gmail, setGmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  try {
    const res = await loginApi({
      gmail,
      password,
    });

    console.log("LOGIN RESPONSE:", res);
    localStorage.setItem("token", res.data.token);
    navigate("/dashboard");
  } catch (error) {
    console.error("LOGIN ERROR:", error);
    alert("Sai tài khoản hoặc mật khẩu");
  } finally {
    setLoading(false);
  }
};



  return (
    <div className="login-page">
      <ul className="circles">
        <li></li><li></li><li></li><li></li><li></li>
      </ul>

      <div className="login-container">
        <div className="logo">
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
        </div>

        <h1>Hệ Thống Đánh Giá Đóng Góp Cá Nhân</h1>
        <p className="subtitle">
          Chào mừng bạn quay trở lại! Vui lòng đăng nhập để bắt đầu đánh giá.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Mã sinh viên / Email</label>
            <div className="input-wrapper">
              <span className="input-icon">👤</span>
              <input
                type="text"
                placeholder="Nhập mã SV hoặc email của bạn"
                value={gmail}
                onChange={(e) =>setGmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Mật khẩu</label>
            <div className="input-wrapper">
              <span className="input-icon">🔒</span>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button className="btn-login" disabled={loading}>
            {loading ? "Đang kiểm tra..." : "Đăng Nhập"}
          </button>
        </form>

        <div className="footer-text">
          Chưa có tài khoản? <a href="#">Đăng ký ngay</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
