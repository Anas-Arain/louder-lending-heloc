import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

/**
 * Trustworthy Expert style reminder:
 * Keep the form calm, direct, and progressive. Dark surfaces carry the content,
 * deep red is reserved for the next action, and every question has a visible label.
 */

type Choice = {
  value: string;
  label: string;
};

type ContactDetails = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  consent: boolean;
};

type FormAnswers = {
  equity: string;
  credit: string;
  income: string;
  property: string;
  contact: ContactDetails;
};

const choiceSteps: Array<{ key: "equity" | "credit" | "income" | "property"; title: string; helper: string; choices: Choice[] }> = [
  {
    key: "equity",
    title: "How much home equity would you like to access?",
    helper: "An estimate is enough for this first step.",
    choices: [
      { value: "under-50000", label: "Less than $50,000" },
      { value: "50000-100000", label: "$50,000 – $100,000" },
      { value: "100000-150000", label: "$100,000 – $150,000" },
      { value: "150000-250000", label: "$150,000 – $250,000" },
      { value: "250000-plus", label: "$250,000+" },
    ],
  },
  {
    key: "credit",
    title: "What is your current credit score range?",
    helper: "Choose the range that is closest to your current estimate.",
    choices: [
      { value: "below-619", label: "Below 619" },
      { value: "620-639", label: "620 – 639" },
      { value: "640-679", label: "640 – 679" },
      { value: "680-739", label: "680 – 739" },
      { value: "740-850", label: "740 – 850" },
    ],
  },
  {
    key: "income",
    title: "What is your approximate annual income before taxes?",
    helper: "Use your best estimate. Do not include sensitive documents here.",
    choices: [
      { value: "under-50000", label: "Less than $50,000" },
      { value: "50000-75000", label: "$50,000 – $75,000" },
      { value: "75000-100000", label: "$75,000 – $100,000" },
      { value: "100000-150000", label: "$100,000 – $150,000" },
      { value: "150000-200000", label: "$150,000 – $200,000" },
    ],
  },
  {
    key: "property",
    title: "What is the approximate value of your property?",
    helper: "A rough estimate is all we need to explore possible options.",
    choices: [
      { value: "under-200000", label: "Less than $200,000" },
      { value: "200000-350000", label: "$200,000 – $350,000" },
      { value: "350000-500000", label: "$350,000 – $500,000" },
      { value: "500000-750000", label: "$500,000 – $750,000" },
      { value: "750000-plus", label: "$750,000+" },
    ],
  },
];

const initialAnswers: FormAnswers = {
  equity: "",
  credit: "",
  income: "",
  property: "",
  contact: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    consent: false,
  },
};

export default function HELOCForm() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<FormAnswers>(initialAnswers);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const totalSteps = choiceSteps.length + 1;
  const progress = useMemo(() => ((step + 1) / totalSteps) * 100, [step, totalSteps]);

  useEffect(() => {
    setError("");
  }, [step]);

  const currentChoiceStep = choiceSteps[step];
  const isContactStep = step === choiceSteps.length;

  const updateChoice = (key: keyof Pick<FormAnswers, "equity" | "credit" | "income" | "property">, value: string) => {
    setAnswers((current) => ({ ...current, [key]: value }));
    setError("");
  };

  const updateContact = (key: keyof ContactDetails, value: string | boolean) => {
    setAnswers((current) => ({
      ...current,
      contact: { ...current.contact, [key]: value },
    }));
    setError("");
  };

  const validateCurrentStep = () => {
    if (currentChoiceStep && !answers[currentChoiceStep.key]) {
      setError("Please choose one option to continue.");
      return false;
    }

    if (isContactStep) {
      const { firstName, lastName, email, phone, consent } = answers.contact;
      if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim()) {
        setError("Please complete each required field.");
        return false;
      }
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        setError("Please enter a valid email address.");
        return false;
      }
      if (!consent) {
        setError("Please confirm that you understand how your information may be used.");
        return false;
      }
    }

    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    if (isContactStep) {
      setSubmitted(true);
      return;
    }
    setStep((current) => Math.min(current + 1, totalSteps - 1));
  };

  const handleBack = () => {
    setError("");
    setStep((current) => Math.max(current - 1, 0));
  };

  if (submitted) {
    return (
      <Card className="border-border bg-card p-8 text-center shadow-2xl shadow-black/20 sm:p-12">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h3 className="mb-3 text-2xl font-bold">Thanks for taking the first step.</h3>
        <p className="mx-auto max-w-lg text-muted-foreground">
          Your answers are ready for review. This page is currently a frontend-only experience and does not transmit personal information yet. Connect an approved lead destination before launch.
        </p>
        <p className="mt-6 text-sm text-muted-foreground">
          No approval, rate, payment, or loan amount is guaranteed by completing this form.
        </p>
      </Card>
    );
  }

  return (
    <Card className="border-border bg-card p-5 shadow-2xl shadow-black/20 sm:p-8">
      <div className="mb-7 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Step {step + 1} of {totalSteps}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">A few quick questions to help you explore possible options.</p>
        </div>
        <LockKeyhole className="mt-1 h-5 w-5 text-accent" aria-label="Information is handled carefully" />
      </div>

      <Progress value={progress} className="mb-8 h-1.5 bg-muted [&>div]:bg-accent" aria-label={`Form progress: step ${step + 1} of ${totalSteps}`} />

      <form
        onSubmit={(event) => {
          event.preventDefault();
          handleNext();
        }}
        noValidate
      >
        {currentChoiceStep && (
          <fieldset>
            <legend className="text-2xl font-bold leading-tight sm:text-3xl">{currentChoiceStep.title}</legend>
            <p className="mt-3 text-sm text-muted-foreground">{currentChoiceStep.helper}</p>
            <div className="mt-6 space-y-3">
              {currentChoiceStep.choices.map((choice) => {
                const selected = answers[currentChoiceStep.key] === choice.value;
                return (
                  <label
                    key={choice.value}
                    className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-md border px-4 py-3 transition-colors duration-150 ${
                      selected ? "border-accent bg-accent/10" : "border-border bg-background hover:border-accent/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name={currentChoiceStep.key}
                      value={choice.value}
                      checked={selected}
                      onChange={() => updateChoice(currentChoiceStep.key, choice.value)}
                      className="h-4 w-4 accent-[var(--primary)]"
                    />
                    <span className="text-sm font-medium sm:text-base">{choice.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        {isContactStep && (
          <fieldset>
            <legend className="text-2xl font-bold leading-tight sm:text-3xl">Where should Louder Lending follow up?</legend>
            <p className="mt-3 text-sm text-muted-foreground">Share your contact details so the lending team can discuss what may be available.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="first-name" className="mb-2 block text-sm font-semibold">First name <span className="text-accent">*</span></label>
                <input id="first-name" required value={answers.contact.firstName} onChange={(event) => updateContact("firstName", event.target.value)} className="h-12 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30" autoComplete="given-name" />
              </div>
              <div>
                <label htmlFor="last-name" className="mb-2 block text-sm font-semibold">Last name <span className="text-accent">*</span></label>
                <input id="last-name" required value={answers.contact.lastName} onChange={(event) => updateContact("lastName", event.target.value)} className="h-12 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30" autoComplete="family-name" />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold">Email <span className="text-accent">*</span></label>
                <input id="email" type="email" required value={answers.contact.email} onChange={(event) => updateContact("email", event.target.value)} className="h-12 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30" autoComplete="email" />
              </div>
              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-semibold">Phone <span className="text-accent">*</span></label>
                <input id="phone" type="tel" required value={answers.contact.phone} onChange={(event) => updateContact("phone", event.target.value)} className="h-12 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30" autoComplete="tel" />
              </div>
            </div>
            <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-md border border-border bg-background p-4 text-sm text-muted-foreground">
              <input type="checkbox" checked={answers.contact.consent} onChange={(event) => updateContact("consent", event.target.checked)} className="mt-0.5 h-4 w-4 accent-[var(--primary)]" />
              <span>I understand that Louder Lending may use these details to contact me about mortgage or home-equity options. Message frequency may vary; I can opt out of texts at any time. <span className="text-accent">*</span></span>
            </label>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">By continuing, you are asking to explore options, not applying for a guaranteed loan or offer. Review the client-approved privacy policy and terms before launch.</p>
          </fieldset>
        )}

        {error && <p role="alert" className="mt-5 rounded-md border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-accent">{error}</p>}

        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <Button type="button" variant="outline" onClick={handleBack} disabled={step === 0} className="sm:min-w-28">
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
            Back
          </Button>
          <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90 sm:min-w-36">
            {isContactStep ? "Finish" : "Continue"}
            {!isContactStep && <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />}
          </Button>
        </div>
      </form>
    </Card>
  );
}
  
