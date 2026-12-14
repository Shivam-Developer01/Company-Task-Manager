import "./AuthLayout.css";

function AuthLayout({ children }) {
  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="brand">
          <div className="brand-logo">✓</div>

          <h1>RKI</h1>

          <p>Organize your work. Track your progress. Complete your goals.</p>

          <div className="demo-credentials">
            <div className="demo-credentials-title">Demo Credentials</div>

            <div className="credential-list">
              <div className="credential-item">
                <span className="credential-role">Admin</span>
                <div className="credential-details">
                  <div>
                    <span className="credential-label">Email:</span>{" "}
                    <span className="credential-value">admin@gmail.com</span>
                  </div>
                  <div>
                    <span className="credential-label">Password:</span>{" "}
                    <span className="credential-value">Admin@123</span>
                  </div>
                </div>
              </div>

              <div className="credential-item">
                <span className="credential-role">Employee</span>
                <div className="credential-details">
                  <div>
                    <span className="credential-label">Email:</span>{" "}
                    <span className="credential-value">shivam@gmail.com</span>
                  </div>
                  <div>
                    <span className="credential-label">Password:</span>{" "}
                    <span className="credential-value">Shivam@123</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-right">{children}</div>
    </div>
  );
}

export default AuthLayout;
