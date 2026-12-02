import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

import { newsletterData } from "./NewsletterData";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage(newsletterData.errorMessage);
      return;
    }

    setMessage(newsletterData.successMessage);
    setEmail("");
  };

  return (
    <section className="bg-gradient-to-br from-pink-50 to-purple-100 px-4 py-20">
      <div className="mx-auto max-w-3xl text-center">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-600 to-purple-600 text-white shadow-lg">
          <Send size={28} />
        </div>

        <span className="mt-6 block font-bold uppercase tracking-widest text-fuchsia-600">
          {newsletterData.subtitle}
        </span>

        <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
          {newsletterData.title}
        </h2>

        <p className="mt-4 text-gray-600">
          {newsletterData.description}
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setMessage("");
            }}
            placeholder={newsletterData.placeholder}
            className="min-w-0 flex-1 rounded-full border border-fuchsia-200 bg-white px-6 py-4 outline-none transition focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-100"
          />

          <button
            type="submit"
            className="rounded-full bg-gradient-to-r from-fuchsia-600 to-purple-600 px-8 py-4 font-bold text-white shadow-md transition hover:scale-105"
          >
            {newsletterData.buttonText}
          </button>
        </form>

        {message && (
          <p
            className={`mt-4 flex items-center justify-center gap-2 text-sm font-semibold ${
              message === newsletterData.successMessage
                ? "text-green-700"
                : "text-red-600"
            }`}
          >
            {message === newsletterData.successMessage && (
              <CheckCircle size={17} />
            )}
            {message}
          </p>
        )}
      </div>
    </section>
  );
}

export default Newsletter;