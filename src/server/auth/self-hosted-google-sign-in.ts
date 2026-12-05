import { getAuthMode } from "@/lib/auth-mode";

type GoogleSignInEnv = {
  AUTH_MODE?: string;
  SELF_HOSTED_GOOGLE_SIGN_IN?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
};

// Sign in with Google on a self-hosted password install. Opt-in with
// SELF_HOSTED_GOOGLE_SIGN_IN=true, reusing the Google OAuth client that
// Search Console and Analytics already use. It signs in existing accounts by
// their email address and never creates one: accounts still come from the
// first visit and invitations.
export function isSelfHostedGoogleSignInEnabled(env: GoogleSignInEnv) {
  return (
    getAuthMode(env.AUTH_MODE) === "password" &&
    env.SELF_HOSTED_GOOGLE_SIGN_IN?.trim() === "true" &&
    Boolean(env.GOOGLE_CLIENT_ID?.trim()) &&
    Boolean(env.GOOGLE_CLIENT_SECRET?.trim())
  );
}
