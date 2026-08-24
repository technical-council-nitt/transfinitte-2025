import Accordion from "./ui/accordion";

const faqItems = [
  {
    question: "What is TransfiNITTe?",
    answer:
      "TransfiNITTe is NIT Trichy’s flagship hackathon. It brings students together for a 42-hour build sprint focused on software and hardware innovation.",
  },
  {
    question: "Who can participate?",
    answer:
      "Participation is open to all the students, regardless of college or department. Any specific eligibility rules will be shared in the registration details.",
  },
  {
    question: "Is there a registration fee?",
    answer:
      "Registration is typically free or kept very minimal. Check the official registration form for the latest fee details before signing up.",
  },
  {
    question: "Will food and accommodation be provided?",
    answer:
      "Food is provided during the event, and accommodation details are shared for outstation participants. Please check the latest logistics update after registering.",
  },
  {
    question: "What kind of projects can we build?",
    answer:
      "The domains of the hackathon are software, hardware, management and entrepreneurship. Anything innovative, feasible, and demo-ready is welcome.",
  },
  {
    question: "How will judging work?",
    answer:
      "Projects are usually judged on idea, execution, technical depth, and impact. A clear demo and good presentation can make a big difference.",
  },
  {
    question: "What are the prizes?",
    answer:
      "Top teams receive prizes, goodies, and special recognition. Final prize details are announced closer to the event.",
  },
];

const Faq = () => {
  return (
    <div>
         
    <section className="w-full flex flex-col items-center justify-center py-16 px-4 gap-8 bg-black">
        <div className="text-3xl md:text-5xl mb-2 font-neue-roman neon-pink text-start z-10">FAQs</div>
     
      <div className="w-full max-w-5xl flex flex-col gap-8">
        {faqItems.map((item) => (
          <Accordion
            key={item.question}
            question={item.question}
            answer={item.answer}
          />
        ))}
      </div>
    </section>
    </div>
  );
};

export default Faq;
//0 0, 10% 0, 10% 10%, 100% 10%, 100% 100%, 0% 100%//path('M 0.33% 4% Q 0.33% 2% 0.4% 2% L 9.5% 2% Q 9.67% 2% 9.67% 4% L 9.67% 20% Q 9.67% 22% 9.8% 22% L 99% 22% Q 99.67% 22% 99.67% 24% L 99.67% 99% L 0.33% 99% Z')"