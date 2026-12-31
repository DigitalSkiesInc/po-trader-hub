import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, CheckCircle2, Loader2, ShieldCheck, Trash2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";

const DELETE_ACCOUNT_ENDPOINT = import.meta.env.VITE_DELETE_ACCOUNT_ENDPOINT;

if (!DELETE_ACCOUNT_ENDPOINT) {
  throw new Error(
    "VITE_DELETE_ACCOUNT_ENDPOINT is not configured. Add it to your .env file.",
  );
}

const DeleteAccount = () => {
  const [email, setEmail] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch(DELETE_ACCOUNT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          additionalInfo: additionalInfo.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(
          `The deletion request could not be submitted (HTTP ${response.status}). Please try again.`,
        );
      }

      setSuccessMessage(
        "Your deletion request was submitted. We will use the email address provided to identify and process your PO Expert Trader account.",
      );
      setEmail("");
      setAdditionalInfo("");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "The deletion request could not be submitted. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-3 text-foreground">
            <img
              src="/app_logo.png"
              alt=""
              className="h-9 w-9 rounded-lg object-cover"
            />
            <span className="font-semibold">PO Expert Trader</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </div>
      </header>

      <main className="container mx-auto max-w-5xl px-4 py-12 md:py-16">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Trash2 className="h-7 w-7" />
          </div>
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary">
            PO Expert Trader
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Delete your account and data
          </h1>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted-foreground">
            Use this page to request deletion of your PO Expert Trader account
            and the personal data associated with it.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          <div className="space-y-6">
            <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-foreground">
                How to request deletion
              </h2>
              <ol className="mt-5 space-y-4 text-sm leading-6 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    1
                  </span>
                  <span>
                    Enter the email address used for your PO Expert Trader
                    account. This may be your email/password login email or your
                    Google sign-in email.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    2
                  </span>
                  <span>
                    Optional: add any details that may help us identify your
                    account, such as your display name or the approximate date
                    you created it.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    3
                  </span>
                  <span>
                    Submit the form. Your request will be stored for later
                    processing and we will use the submitted email to identify
                    your account.
                  </span>
                </li>
              </ol>
            </section>

            <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-foreground">
                What data is deleted
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
                <li>
                  Your PO Expert Trader account profile, including your email
                  address and name.
                </li>
                <li>
                  App-specific account data associated with your account.
                </li>
              </ul>
            
            </section>

            <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-foreground">
                What is kept and for how long
              </h2>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                The email address and optional additional information submitted
                with your deletion request are kept for 30 days after the
                deletion request is completed so the action can be verified and
                audited, then deleted.
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Personal account data is not intentionally retained after
                deletion. Limited records may be kept only where legally
                required or where necessary to investigate fraud or security
                issues; in that case, the applicable legal or investigation
                retention period applies.
              </p>
            </section>
          </div>

          <section className="h-fit rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
            <div className="mb-6 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">
                  Submit a deletion request
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Required fields are marked with an asterisk.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email">
                  Email address <span aria-hidden="true">*</span>
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  disabled={isSubmitting}
                />
                <p className="text-xs text-muted-foreground">
                  Enter the email used to create your account or sign in with
                  Google.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="additionalInfo">
                  Additional information (optional)
                </Label>
                <Textarea
                  id="additionalInfo"
                  name="additionalInfo"
                  value={additionalInfo}
                  onChange={(event) => setAdditionalInfo(event.target.value)}
                  placeholder="Display name, approximate account creation date, or other details that may help identify your account"
                  disabled={isSubmitting}
                  className="min-h-32"
                />
                <p className="text-xs text-muted-foreground">
                  Do not include passwords or other sensitive authentication
                  details.
                </p>
              </div>

              {successMessage && (
                <div
                  role="status"
                  className="flex gap-3 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-900"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span>{successMessage}</span>
                </div>
              )}

              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive"
                >
                  {errorMessage}
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting request...
                  </>
                ) : (
                  <>
                    <Trash2 className="h-4 w-4" />
                    Submit account deletion request
                  </>
                )}
              </Button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
};

export default DeleteAccount;
