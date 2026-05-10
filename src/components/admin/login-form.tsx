import { loginAction } from "@/actions/auth";
import { SubmitButton } from "@/components/forms/submit-button";

export function LoginForm() {
  return (
    <form action={loginAction} className="panel space-y-5 p-6 sm:p-8">
      <div>
        <label className="field-label" htmlFor="username">
          Admin username
        </label>
        <input className="field-input" id="username" name="username" required />
      </div>

      <div>
        <label className="field-label" htmlFor="password">
          Password
        </label>
        <input
          className="field-input"
          id="password"
          name="password"
          required
          type="password"
        />
      </div>

      <SubmitButton className="w-full justify-center" pendingLabel="Signing in...">
        Enter admin panel
      </SubmitButton>
    </form>
  );
}
