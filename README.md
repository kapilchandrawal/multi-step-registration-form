# Multi-Step Registration Form

A responsive, multi-step registration form built with React.js, featuring form validation, step-by-step navigation, and a clean user interface. This project demonstrates form management, client-side validation, and responsive UI development.

## Features

- **Multi-step Registration:** Divides the registration process into three steps: Personal Information, Billing Information, and Legal Information.
- **Form Validation:** Implements client-side validation using React Hook Form and Zod.
- **Step Navigation:** Allows users to navigate between registration steps using Previous and Next buttons.
- **Progress Indicator:** Visually displays the current registration step and overall progress.
- **Validation Feedback:** Displays clear validation messages for invalid or missing inputs.
- **Success Screen:** Shows a confirmation message after successful form submission.
- **Form Reset:** Allows users to restart the registration process.
- **Responsive Design:** Adapts the layout for mobile, tablet, and desktop screens.
- **Accessibility:** Includes form labels, ARIA attributes, and visible keyboard focus indicators.

## Technologies Used

- **React.js** – Building the user interface and managing component state.
- **JavaScript (ES6+)** – Application logic and interactivity.
- **Tailwind CSS** – Responsive styling and UI design.
- **React Hook Form** – Form state management and submission handling.
- **Zod** – Schema-based form validation.
- **@hookform/resolvers** – Integrating Zod validation with React Hook Form.
- **Vite** – Development server and build tooling.
- **Git & GitHub** – Version control and source code management.

## Installation and Setup

### Prerequisites

- Node.js installed on your machine.
- npm (comes with Node.js).
- Git installed on your machine.

### 1. Clone the repository

```bash
git clone https://github.com/kapilchandrawal/multi-step-registration-form.git
```

### 2. Navigate to the project directory

```bash
cd multi-step-registration-form
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal (usually `http://localhost:5173`) to view the application.

## Build for Production

To create an optimized production build, run:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Note

This project currently demonstrates frontend registration flow and client-side validation. Form submission is simulated; no backend account creation or data persistence is implemented.

---

## Author

**Kapil Chandrawal**

[GitHub](https://github.com/kapilchandrawal) · [LinkedIn](https://linkedin.com/in/kapilchandrawal/)