import { logIn } from "../auth/auth.js";

export const LoginComponent = () => {
  const element = document.createElement("div");
  element.classList.add("login-container");
  element.innerHTML = `
    <div class="login-card">
      <h2 class="login-title">Sign In</h2>

      <form class="login-form">
        <div class="inputs">
          <input type="text" class="input username" placeholder="Username" name="username" />
          <p class="error username-error"></p>
          <input type="password" class="input password" placeholder="Password" name="password"/>
          <p class="error password-error"></p>
          <div class="save-user"><input name="save-user" class="remember-me" type="checkbox"/><small>Remember me</small></div>
        </div>

        <button class="btn login-btn">Login</button>

      </form>
      <p class="error submit-error"></p>

      <div class="register">
        Don't have an account? <a href="asdf" class="blue-text">Register</a>
      </div>
    </div>
  `;

  const init = () => {
    const form = element.querySelector(".login-form");
    const user = element.querySelector(".username") as HTMLInputElement;
    const secret = element.querySelector(".password") as HTMLInputElement;
    const rememberMe = element.querySelector(
      ".remember-me"
    ) as HTMLInputElement;

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = user?.value;
      const password = secret?.value;

      const message = await logIn({ username, password }, rememberMe.checked);
    });
  };

  return { element, init };
};
