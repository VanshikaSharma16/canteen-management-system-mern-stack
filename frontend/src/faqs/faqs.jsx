import React from 'react';
import Header from '../components/header/header';
import Footer from '../components/footer/footer';

const faqs = [
  {
    question: "What is Mayuri Online?",
    answer:
      "Mayuri Online is a digital food ordering platform for students at VIT Bhopal. It allows you to place food orders online and avoid waiting in queues at the cafeteria."
  },
  {
    question: "Who can use this platform?",
    answer:
      "Currently, the platform is designed exclusively for students and faculty of VIT Bhopal."
  },
  {
    question: "How do I place an order?",
    answer:
      "Log in using your VIT credentials, browse the available menu, select your items, and confirm your order. You'll receive a notification once your food is ready."
  },
  {
    question: "Is online payment available?",
    answer:
      "Yes, we support multiple payment methods including UPI, debit/credit cards, and cash on pickup."
  },
  {
    question: "Can I cancel or modify my order?",
    answer:
      "Orders can be modified or canceled only within 2 minutes of placing them. After that, the kitchen starts preparing your food."
  },
  {
    question: "How do I contact support?",
    answer:
      "You can reach out to us using the Contact Us page or email us directly at mayurionline@vitbhopal.ac.in."
  }
];

const Faq = () => {
  return (
    <div className="bg-black text-white min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow px-6 sm:px-10 py-10 max-w-6xl mx-auto">
        <section className="bg-[#1a1a1a] rounded-2xl shadow-lg shadow-orange-500/10 border border-orange-500/20 p-8 sm:p-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-center text-orange-500 mb-10">
            Frequently Asked <span className="text-white">Questions</span>
          </h1>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-[#111111] rounded-xl p-5 border border-orange-500/10 shadow-md">
                <h2 className="text-xl font-bold text-orange-400 mb-2">{faq.question}</h2>
                <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Faq;
