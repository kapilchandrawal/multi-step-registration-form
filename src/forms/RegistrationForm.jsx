import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Defines validation rules for all three registration steps
const registrationSchema = z.object({
  username: z.string().trim().min(3, "Username must be at least 3 characters"),

  address: z.string().trim().min(5, "Address must be at least 5 characters"),

  toc: z.boolean().refine((value) => value === true, {
    message: "You must accept the Terms and Conditions",
  }),

  pp: z.boolean().refine((value) => value === true, {
    message: "You must accept the Privacy Policy",
  }),
});

// Defines the registration steps displayed in the progress indicator
const steps = ["Personal", "Billing", "Legal"];

const RegistrationForm = () => {
  // Tracks the current registration step (0: Personal, 1: Billing, 2: Legal)
  const [currentStep, setCurrentStep] = useState(0);

  // Tracks whether registration has been completed successfully
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Connects React Hook Form with Zod validation
  const {
    register,
    handleSubmit,
    trigger,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registrationSchema),
    mode: "onChange",
    defaultValues: {
      username: "",
      address: "",
      toc: false,
      pp: false,
    },
  });

  // Validates the current step before allowing navigation
  const nextStep = async () => {
    const fields = [["username"], ["address"], ["toc", "pp"]];

    const isStepValid = await trigger(fields[currentStep]);

    if (isStepValid) {
      setCurrentStep((prev) => Math.min(prev + 1, 2));
    }
  };

  // Moves to the previous step without going below the first step
  const previousStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  // Resets the form and allows the user to register again
  const restartRegistration = () => {
    reset();
    setCurrentStep(0);
    setIsSubmitted(false);
  };

  // Handles successful form submission
  const onSubmit = (data) => {
    console.log("Registration successful:", data);
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-indigo-950 flex flex-col items-center px-4 py-6 sm:py-8 text-slate-900 antialiased relative">
      <div
        style={{
          clipPath: "polygon(0 0, 100% 0, 100% 80%, 0% 100%)",
          height: "34rem",
        }}
        className="absolute bg-indigo-900 inset-x-0 top-0"
      ></div>
      <div className="mx-auto z-10 mt-4 sm:mt-6 text-center px-2">
        <p className="mb-4 inline-flex items-center rounded-full border border-indigo-300/30 bg-indigo-800/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-200">
          Membership Registration
        </p>

        <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
          A better experience <br className="sm:hidden" />
          starts <span className="text-indigo-300">here.</span>
        </h1>

        <p className="text-indigo-200 mt-4 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
          Join the Club in three simple steps. Complete your details and get
          started.
        </p>
      </div>
      <div className="w-full max-w-xl mt-6 mb-4 rounded-2xl border border-indigo-100 shadow-2xl shadow-indigo-950/20 bg-white mx-auto overflow-hidden z-10">
        <div className="px-5 py-6 sm:px-8 sm:py-10 md:px-12">
          {/* Registration card heading */}
          <div className="mb-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
              Your Registration
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Follow the steps below to complete your membership.
            </p>
          </div>
          {!isSubmitted ? (
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Accessible progress indicator for the registration steps */}
              <div
                className="mb-10"
                role="group"
                aria-label="Registration progress"
              >
                <div className="flex items-center">
                  {steps.map((step, index) => (
                    <div
                      key={step}
                      className="flex items-center flex-1 last:flex-none"
                      aria-current={index === currentStep ? "step" : undefined}
                    >
                      {/* Step number */}
                      <div className="flex flex-col items-center">
                        <div
                          className={`h-8 w-8 sm:h-9 sm:w-9 rounded-full flex items-center justify-center font-semibold text-sm
                          ${
                            index <= currentStep
                              ? "bg-indigo-600 text-white"
                              : "bg-slate-200 text-slate-500"
                          }`}
                        >
                          {index + 1}
                        </div>

                        {/* Step name */}
                        <span
                          className={`mt-2 text-xs sm:text-sm font-medium whitespace-nowrap ${
                            index <= currentStep
                              ? "text-indigo-700"
                              : "text-slate-400"
                          }`}
                        >
                          {step}
                        </span>
                      </div>

                      {/* Connecting line between steps */}
                      {index < steps.length - 1 && (
                        <div
                          className={`h-1 flex-1 mx-1 sm:mx-2 mb-6 rounded ${
                            index < currentStep
                              ? "bg-indigo-500"
                              : "bg-slate-200"
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mb-8 h-px w-full bg-indigo-100" />

              {/* Step 1: Personal Information */}
              {currentStep === 0 && (
                <section>
                  <h2 className="font-semibold text-3xl mb-8">
                    Personal Information
                  </h2>
                  <p className="text-sm text-slate-500 -mt-5 mb-7">
                    Tell us a little about yourself to get started.
                  </p>
                  <label
                    htmlFor="username"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Username
                  </label>
                  <input
                    type="text"
                    id="username"
                    placeholder="Enter your username"
                    autoComplete="username"
                    aria-invalid={!!errors.username}
                    aria-describedby={
                      errors.username ? "username-error" : undefined
                    }
                    className={`w-full rounded-lg border px-4 py-3 outline-none transition duration-200
                    ${
                      errors.username
                        ? "border-red-500 focus:ring-2 focus:ring-red-200"
                        : "border-slate-300 bg-white text-slate-800 placeholder:text-slate-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                    }`}
                    {...register("username")}
                  />
                  {/* Displays the username validation error */}
                  {errors.username && (
                    <p
                      id="username-error"
                      role="alert"
                      className="text-red-500 text-sm mt-2"
                    >
                      {errors.username.message}
                    </p>
                  )}
                </section>
              )}

              {/* Step 2: Billing Information */}
              {currentStep === 1 && (
                <section>
                  <h2 className="font-semibold text-3xl mb-8">
                    Billing Information
                  </h2>
                  <p className="text-sm text-slate-500 -mt-5 mb-7">
                    Provide your billing address for registration details.
                  </p>
                  <label
                    htmlFor="address"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Address
                  </label>
                  <input
                    type="text"
                    id="address"
                    placeholder="Enter your billing address"
                    autoComplete="street-address"
                    aria-invalid={!!errors.address}
                    aria-describedby={
                      errors.address ? "address-error" : undefined
                    }
                    className={`w-full rounded-lg border px-4 py-3 outline-none transition duration-200
                    ${
                      errors.address
                        ? "border-red-500 focus:ring-2 focus:ring-red-200"
                        : "border-slate-300 bg-white text-slate-800 placeholder:text-slate-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                    }`}
                    {...register("address")}
                  />

                  {/* Displays the address validation error */}
                  {errors.address && (
                    <p
                      id="address-error"
                      role="alert"
                      className="text-red-500 text-sm mt-2"
                    >
                      {errors.address.message}
                    </p>
                  )}
                </section>
              )}

              {/* Step 3: Legal Information */}
              {currentStep === 2 && (
                <section>
                  <h2 className="font-semibold text-3xl mb-8">
                    Legal Information
                  </h2>
                  <p className="text-sm text-slate-500 -mt-5 mb-7">
                    Review and accept our policies before completing
                    registration.
                  </p>

                  {/* Terms and Conditions checkbox */}
                  <div className="mb-5">
                    <div className="flex items-start gap-3">
                      <input
                        id="toc"
                        type="checkbox"
                        className="mt-1 h-5 w-5 accent-indigo-600 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded"
                        aria-invalid={!!errors.toc}
                        aria-describedby={errors.toc ? "toc-error" : undefined}
                        {...register("toc")}
                      />

                      <label
                        htmlFor="toc"
                        className="text-sm text-gray-700 cursor-pointer"
                      >
                        I accept the{" "}
                        <a className="text-indigo-700 underline" href="/">
                          Terms and Conditions
                        </a>
                        .
                      </label>
                    </div>

                    {/* Displays the Terms and Conditions validation error */}
                    {errors.toc && (
                      <p
                        id="toc-error"
                        role="alert"
                        className="text-red-500 text-sm mt-2"
                      >
                        {errors.toc.message}
                      </p>
                    )}
                  </div>

                  {/* Privacy Policy checkbox */}
                  <div className="mb-5">
                    <div className="flex items-start gap-3">
                      <input
                        id="pp"
                        type="checkbox"
                        className="mt-1 h-5 w-5 accent-indigo-600 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded"
                        aria-invalid={!!errors.pp}
                        aria-describedby={errors.pp ? "pp-error" : undefined}
                        {...register("pp")}
                      />

                      <label
                        htmlFor="pp"
                        className="text-sm text-gray-700 cursor-pointer"
                      >
                        I accept the{" "}
                        <a className="text-indigo-700 underline" href="/">
                          Privacy Policy
                        </a>
                        .
                      </label>
                    </div>

                    {/* Displays the Privacy Policy validation error */}
                    {errors.pp && (
                      <p
                        id="pp-error"
                        role="alert"
                        className="text-red-500 text-sm mt-2"
                      >
                        {errors.pp.message}
                      </p>
                    )}
                  </div>
                </section>
              )}
              {/* Navigation buttons: Previous, Next, and final submission */}
              <div className="flex gap-4 mt-6">
                {/* Previous button: disabled on the first step */}
                <button
                  type="button"
                  onClick={previousStep}
                  disabled={currentStep === 0}
                  className="w-full rounded-lg bg-slate-100 px-8 py-3 font-medium text-slate-700 transition duration-200 hover:bg-slate-200 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Previous
                </button>

                {/* Next button: visible until the final step */}
                {currentStep < 2 && (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="w-full rounded-lg bg-indigo-600 px-8 py-3 font-medium text-white transition duration-200 hover:bg-indigo-700 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                  >
                    Next
                  </button>
                )}

                {/* Create Account button: visible only on the final step */}
                {currentStep === 2 && (
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-indigo-600 px-8 py-3 font-medium text-white transition duration-200 hover:bg-indigo-700 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                  >
                    Create Account
                  </button>
                )}
              </div>
            </form>
          ) : (
            // Announces successful registration to screen readers
            <div className="py-10 text-center" role="status">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100">
                <span className="text-4xl text-indigo-700">✓</span>
              </div>

              <h2 className="mb-3 text-3xl font-semibold text-indigo-950">
                Registration Successful!
              </h2>

              <p className="text-slate-600">
                Your registration details have been submitted successfully.
              </p>

              <p className="mt-2 text-sm text-indigo-500">
                Thank you for joining the Club!
              </p>
              {/* Allows the user to start a new registration */}
              <button
                type="button"
                onClick={restartRegistration}
                className="mt-8 rounded-lg bg-indigo-600 px-8 py-3 font-medium text-white transition duration-200 hover:bg-indigo-700 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Register Another Account
              </button>
            </div>
          )}
        </div>
      </div>
      {/* Demo information footer */}
      <div className="z-10 mb-2 text-center px-4">
        <p className="text-xs text-indigo-200">Registration Demo</p>
        <p className="mt-1 text-xs text-indigo-300/70">
          No account is created or stored. This is a frontend demonstration.
        </p>
      </div>
    </div>
  );
};

export default RegistrationForm;
