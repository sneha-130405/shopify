import React, { useState } from 'react';
import './FAQAccordion.css';

const faqs = [
  {
    question: 'What is the product made of?',
    answer: 'Our product is made from high quality, durable materials for long-lasting use.'
  },
  {
    question: 'How fast is the shipping?',
    answer: 'We offer fast shipping, usually within 2-5 business days.'
  },
  {
    question: 'Is there a warranty?',
    answer: 'Yes, all products come with a 1-year warranty.'
  },
  {
    question: 'Can I return the product?',
    answer: 'Returns are accepted within 30 days of purchase.'
  }
];

function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = idx => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="faq-section">
      <h2>Frequently Asked Questions</h2>
      <div className="faq-list">
        {faqs.map((faq, idx) => (
          <div key={idx} className="faq-item">
            <button className="faq-question" onClick={() => toggleFAQ(idx)}>
              {faq.question}
              <span className={`arrow ${openIndex === idx ? 'open' : ''}`}>▼</span>
            </button>
            <div className={`faq-answer ${openIndex === idx ? 'show' : ''}`}>
              {faq.answer}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQAccordion;
