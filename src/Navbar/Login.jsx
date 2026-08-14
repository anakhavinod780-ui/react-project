import "./Login.css";

function Login() {
  return (
    <div className="login-page">

      <div className="login-card">

        <h1>Welcome Back</h1>
        <p>Sign in to your college account</p>

        <form>

          <label>Username</label>
          <input
            type="text"
            placeholder="Enter your username"
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
          />

          <div className="login-options">

            <label>
              <input type="checkbox" />
              Remember Me
            </label>

            <a href="#">Forgot Password?</a>

          </div>

          <button type="submit">
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;