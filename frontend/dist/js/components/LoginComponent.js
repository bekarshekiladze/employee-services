export const LoginComponent = () => {
    const element = document.createElement("div");
    element.classList.add("login-container");
    element.innerHTML = `
    <div class="login-card">
      <h2>Sign In</h2>

      <form class="login-form">
        <div class="inputs">
          <input type="text" class="input password" placeholder="Username" name="user" />
          <p class="error username-error"></p>
          <input type="password" class="input password" placeholder="Password" name="password"/>
          <p class="error password-error"></p>
        </div>

        <button class="btn login-btn">Login</button>

      </form>
      <p class="error submit-error"></p>

      <div class="register">
        Don't have an account? <a href="" class="blue-text">Register</a>
      </div>
    </div>
  `;
    const init = () => { };
    return { element, init };
};
//# sourceMappingURL=LoginComponent.js.map