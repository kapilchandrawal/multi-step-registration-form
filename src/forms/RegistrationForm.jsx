import { useState } from "react";
const RegistrationForm = () => {
  // Tracks the current registration step (0: Personal, 1: Billing, 2: Legal)
  const [currentStep, setCurrentStep] = useState(0);

  // Stores all registration form data across steps
  const [formData, setFormData] = useState({
    username: "",
    address: "",
    toc: false,
    pp: false,
  });

  // Moves to the next step without exceeding the final step
  const nextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, 2));
  };

  // Moves to the previous step without going below the first step
  const previousStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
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
          <form onSubmit={(e) => e.preventDefault()}>
            {/* Step 1: Personal Information */}
            {currentStep === 0 && (
              <section>
                <h2 className="font-semibold text-3xl mb-8">
                  Personal Information
                </h2>
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  className="text-input"
                  value={formData.username}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      username: e.target.value,
                    }))
                  }
                />
              </section>
            )}

            {/* Step 2: Billing Information */}
            {currentStep === 1 && (
              <section>
                <h2 className="font-semibold text-3xl mb-8">
                  Billing Information
                </h2>
                <label htmlFor="address">Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  className="text-input"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      address: e.target.value,
                    }))
                  }
                />
              </section>
            )}

            {/* Step 3: Legal Information */}
            {currentStep === 2 && (
              <section>
                <h2 className="font-semibold text-3xl mb-8">
                  Legal Information
                </h2>
                <div className="block mt-6">
                  <input
                    id="toc"
                    name="toc"
                    type="checkbox"
                    checked={formData.toc}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        toc: e.target.checked,
                      }))
                    }
                    className="p-3 text-green-600 rounded mr-3 border-2 border-gray-300 cursor-pointer"
                  />
                  <label htmlFor="toc">
                    I accept the{" "}
                    <a className="text-blue-400 underline" href="/">
                      Terms and Conditions
                    </a>
                    .
                  </label>
                </div>
                <div className="block mt-6">
                  <input
                    id="pp"
                    name="pp"
                    type="checkbox"
                    checked={formData.pp}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        pp: e.target.checked,
                      }))
                    }
                    className="p-3 text-green-600 rounded mr-3 border-2 border-gray-300 cursor-pointer"
                  />
                  <label htmlFor="pp">
                    I accept the{" "}
                    <a className="text-blue-400 underline" href="/">
                      Privacy Policy
                    </a>
                    .
                  </label>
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
