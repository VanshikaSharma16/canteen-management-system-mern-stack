import React, { useState } from "react";

const MoreAboutUs = () => {
  const [activeSection, setActiveSection] = useState("Frequent Questions");
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  const faqs = [
    {
      question: "How does Mayuri Online work?",
      answer:
        "Mayuri Online allows students to order food from the cafeteria without waiting in queues. You can place an order online and pick it up when it's ready.",
    },
    {
      question: "What payment methods are accepted?",
      answer:
        "We accept UPI, credit/debit cards, and cash on pickup for your convenience.",
    },
    {
      question: "Can I track my order in real-time?",
      answer:
        "Yes! You can track your order status along with estimated delivery time in the app.",
    },
    {
      question: "Are there any special discounts or promotions?",
      answer:
        "Yes! We offer student discounts and occasional promo codes for special deals. Stay tuned for updates!",
    },
  ];

  const sections = {
    "Frequent Questions": (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-card-light/80 border border-white/5 p-6 md:p-8 rounded-3xl shadow-glow backdrop-blur-xl">
        <div className="md:col-span-1 bg-white/5 p-4 md:p-6 rounded-2xl">
          <ul className="space-y-3 md:space-y-4 text-base md:text-lg font-medium">
            {faqs.map((faq, index) => (
              <li
                key={index}
                className={`p-2 md:p-3 rounded-lg transition-all duration-300 ${
                  selectedQuestion?.question === faq.question
                    ? "bg-gradient-to-r from-primary-dark to-primary text-black shadow-button-glow"
                    : "hover:bg-white/10 hover:text-primary cursor-pointer"
                }`}
                onClick={() => setSelectedQuestion(faq)}
              >
                {faq.question}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2 p-4 md:p-8 bg-white/5 rounded-2xl flex flex-col items-center justify-center text-center">
          {selectedQuestion ? (
            <div className="animate-fade-in">
              <h4 className="text-xl md:text-2xl font-semibold text-primary mb-3 md:mb-4">
                {selectedQuestion.question}
              </h4>
              <p className="text-white/70 text-base md:text-lg">
                {selectedQuestion.answer}
              </p>
            </div>
          ) : (
            <p className="text-white/50 text-lg md:text-xl">
              Click on a question to see the answer.
            </p>
          )}
        </div>
      </div>
    ),
    "Who We Are?": (
      <div className="bg-card-light/80 border border-white/5 p-6 md:p-8 rounded-3xl shadow-glow text-center">
        <h3 className="text-2xl md:text-3xl font-semibold text-primary mb-4 md:mb-6">
          Who We Are?
        </h3>
        <p className="text-white/70 text-base md:text-lg leading-relaxed">
          Mayuri Online is a student-friendly food ordering platform that
          enables quick and easy access to cafeteria food. We aim to make your
          campus life more convenient and enjoyable!
        </p>
      </div>
    ),
    "Partner Program": (
      <div className="bg-card-light/80 border border-white/5 p-6 md:p-8 rounded-3xl shadow-glow text-center">
        <h3 className="text-2xl md:text-3xl font-semibold text-primary mb-4 md:mb-6">
          Partner with Us
        </h3>
        <p className="text-white/70 text-base md:text-lg leading-relaxed">
          Join our partner program and bring your food services to students with
          ease. Collaborate with us to expand your reach and grow your business!
        </p>
      </div>
    ),
    "Help & Support": (
      <div className="bg-card-light/80 border border-white/5 p-6 md:p-8 rounded-3xl shadow-glow text-center">
        <h3 className="text-2xl md:text-3xl font-semibold text-primary mb-4 md:mb-6">
          Help & Support
        </h3>
        <p className="text-white/70 text-base md:text-lg leading-relaxed">
          Need assistance? Contact our support team for queries related to
          orders, payments, or technical issues. We're here to help you 24/7!
        </p>
      </div>
    ),
  };

  return (
    <section className="p-4 md:p-8 bg-transparent text-white">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 md:mb-8">
        <h2 className="text-3xl md:text-4xl font-display font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-center md:text-left mb-4 md:mb-0">
          Know More About Us!
        </h2>

        <nav className="w-full md:w-auto">
          <ul className="flex flex-wrap justify-center md:place-content-between sm:place-content-between md:gap-2 sm:gap-4 text-sm sm:text-base md:text-lg font-medium">
            {Object.keys(sections).map((section) => (
              <li
                key={section}
                className={`px-4 py-2 md:px-5 md:py-2.5 rounded-full cursor-pointer transition-all duration-300 ${
                  activeSection === section
                    ? "bg-gradient-to-r from-primary-dark to-primary text-black shadow-button-glow"
                    : "bg-white/5 text-white/70 hover:bg-white/10"
                }`}
                onClick={() => {
                  setActiveSection(section);
                  setSelectedQuestion(null);
                }}
              >
                {section}
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="transition-all duration-500 animate-fade-in">
        {sections[activeSection]}
      </div>
    </section>
  );
};

export default MoreAboutUs;
