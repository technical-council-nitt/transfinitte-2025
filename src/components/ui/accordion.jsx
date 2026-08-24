import { useState } from "react"

export const Accordion = ({ question, answer }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleToggle = () => {
    setIsExpanded((prev) => !prev)
  }

  return (
    <div className="w-full relative max-w-7xl mx-auto my-4">
      {/* Folder tab */}
      <div className="w-[8.9%] min-w-[95px] max-w-[120px] h-[18px] bg-black ml-[3px] relative z-10" />

      {/* Folder shell behind question */}
      <div className="relative w-full max-w-[1342px] -mt-[18px]">
        <div
          style={{
            background:
              "linear-gradient(90deg, #7d6087 0%, #a882c9 50%, #887fa6 75%, #7d6087 100%)",
            clipPath:
              "polygon(-3% -3%, 13% -3%, 13% 17%, 103% 17%, 103% 103%, -3% 103%)",
            minHeight: "62px",
            padding: "3px",
          }}
          className="w-full rounded-[9px] relative overflow-visible"
        >
          <div
            style={{
              clipPath:
                "polygon(0 0, 12.3% 0, 12.3% 19%, 99.3% 19%, 99.3% 100%, 0 100%)",
              background: "black",
              position: "absolute",
              inset: 0,
            }}
            className="w-full h-full rounded-[6px]"
          />
        </div>
      </div>

      {/* Question row — always visible */}
      <div
        className="relative w-full max-w-[1342px] bg-black rounded-[10px] px-[15px] py-[19px] flex flex-col gap-4 -mt-[30px] z-10"
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "10px",
            border: "3px solid transparent",
            background:
              "linear-gradient(90deg, #7592ff 0%, #ff4d80 50%, #fc5be2 75%, #7592ff 100%)",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            pointerEvents: "none",
            zIndex: 5,
          }}
        />

        <div className="flex flex-row w-full items-center justify-between z-10">
          <div
            className="faq-question-card text-white font-neue-roman font-medium break-words"
            style={{ fontSize: "clamp(16px, 3vw, 24px)" }}
          >
            {question}
          </div>
          <button
            onClick={handleToggle}
            className="w-[40px] h-[40px] shrink-0 flex items-center justify-center bg-[#1a1a1a] rounded-full border border-[#a882c9]"
          >
            <span className="text-3xl text-white">{isExpanded ? "-" : "+"}</span>
          </button>
        </div>
      </div>

      {/* Answer file — slides out below the question */}
      {isExpanded && (
        <div className="relative z-20 w-full max-w-[1342px] px-2 md:px-4 mt-3">
          <div className="faq-answer-card bg-white rounded-[10px] px-3 py-4 shadow-lg text-black text-sm md:text-base font-normal leading-relaxed">
            {answer}
          </div>
        </div>
      )}
    </div>
  )
}

export default Accordion
