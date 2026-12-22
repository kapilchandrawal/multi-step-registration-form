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

const RegistrationForm = () => {
  // Tracks the current registration step (0: Personal, 1: Billing, 2: Legal)
  const [currentStep, setCurrentStep] = useState(0);

  // Connects React Hook Form with Zod validation
  const {
    register,
    handleSubmit,
    trigger,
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

  // Handles successful form submission
  const onSubmit = (data) => {
    console.log("Registration successful:", data);
  };

  return (
    <div className="min-h-screen bg-green-900 flex flex-col items-start text-gray-900 antialiased relative">
      <div
        style={{
          clipPath: "polygon(0 0, 100% 0, 100% 80%, 0% 100%)",
          height: "34rem",
        }}
        className="absolute bg-green-800 inset-x-0 top-0"
      ></div>
      <div className="mx-auto z-10 mt-34 text-center">
        <h1 className="text-white text-5xl font-semibold">
          Welcome to <span className="text-yellow-500">the Club</span>
        </h1>
        <p className="text-green-200 mt-2">
          Become a new member in 3 easy steps
        </p>
      </div>
      <div className="max-w-xl w-full mt-24 mb-24 rounded-lg shadow-2xl bg-white mx-auto overflow-hidden z-10">
        <div className="px-16 py-10">
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Step 1: Personal Information */}
            {currentStep === 0 && (
              <section>
                <h2 className="font-semibold text-3xl mb-8">
                  Personal Information
                </h2>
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
                        : "border-gray-300 focus:border-green-600 focus:ring-2 focus:ring-green-100"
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
                        : "border-gray-300 focus:border-green-600 focus:ring-2 focus:ring-green-100"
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

                {/* Terms and Conditions checkbox */}
                <div className="mb-5">
                  <div className="flex items-start gap-3">
                    <input
                      id="toc"
                      type="checkbox"
                      className="mt-1 h-5 w-5 accent-green-600 cursor-pointer"
                      aria-invalid={!!errors.toc}
                      aria-describedby={errors.toc ? "toc-error" : undefined}
                      {...register("toc")}
                    />

                    <label
                      htmlFor="toc"
                      className="text-sm text-gray-700 cursor-pointer"
                    >
                      I accept the{" "}
                      <a className="text-green-700 underline" href="/">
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
                      className="mt-1 h-5 w-5 accent-green-600 cursor-pointer"
                      aria-invalid={!!errors.pp}
                      aria-describedby={errors.pp ? "pp-error" : undefined}
                      {...register("pp")}
                    />

                    <label
                      htmlFor="pp"
                      className="text-sm text-gray-700 cursor-pointer"
                    >
                      I accept the{" "}
                      <a className="text-green-700 underline" href="/">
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
                className="bg-gray-500 text-white rounded px-8 py-4 w-full disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              {/* Next button: visible until the final step */}
              {currentStep < 2 && (
                <button
                  type="button"
                  onClick={nextStep}
                  className="bg-green-600 text-white rounded px-8 py-4 w-full"
                >
                  Next
                </button>
              )}

              {/* Create Account button: visible only on the final step */}
              {currentStep === 2 && (
                <button
                  type="submit"
                  className="bg-green-600 text-white rounded px-8 py-4 w-full"
                >
                  Create Account
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;
