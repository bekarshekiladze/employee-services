export const Login = () => {
    const element = document.createElement("div");
    element.classList.add("login-container");
    element.innerHTML = `<div class="login-card">
      <h2>Sign In</h2>

      <input type="text" class="input" placeholder="Username" />
      <input type="password" class="input" placeholder="Password" />

      <button class="btn login-btn">Login</button>

      <div class="register">
        Don't have an account? <a href="">Register</a>
      </div>
    </div>`;
    const init = () => { };
    return { element, init };
};
//# sourceMappingURL=Login.js.map