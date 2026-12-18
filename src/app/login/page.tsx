import { redirect } from "next/navigation";
import { Container, PageHero, Placeholder } from "@/components/ui";
import { getUser } from "@/lib/auth";
import { authConfigured } from "@/lib/supabase/config";
import { pageMeta } from "@/lib/meta";
import { LoginForm } from "./LoginForm";
import { safeNext } from "@/lib/safe-next";

export const metadata = { ...pageMeta("Log in", "Log in to access your courses.", "/login"), robots: { index: false, follow: false } };

export default async function Login({ searchParams }: { searchParams: Promise<{ next?: string; reauth?: string }> }) {
  const sp = await searchParams;
  const next = safeNext(sp.next);
  const ready = authConfigured();
  const user = await getUser();
  if (user && !sp.reauth) redirect(next);
  return (
    <>
      <PageHero variant="network" eyebrow="Learner login" title="Log in to your courses." text="No password to remember: enter your email and I'll send you a one-time login link." />
      <Container className="max-w-xl py-14">
        {!ready && <div className="mb-5"><Placeholder>Login is not switched on yet: the login service still has to be connected (see the README). The form below is a preview and cannot send links yet.</Placeholder></div>}
        <div className="rounded-2xl border border-line bg-surface p-7 shadow-sm">
          {sp.reauth && <p className="mb-4 rounded-lg bg-soft p-3 text-sm text-muted">For security, please confirm your email again to continue.</p>}
          <LoginForm next={next} disabled={!ready} />
        </div>
      </Container>
    </>
  );
}
