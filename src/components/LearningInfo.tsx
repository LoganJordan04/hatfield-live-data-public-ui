import type { ReactNode } from "react";
import QuizField from "./QuizField";

type LearningInfoProps = {
  stepTitle: string;
  introduction: string;
  content: ReactNode;
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
};

export default function LearningInfo({
  stepTitle,
  introduction,
  content, 
  question, 
  optionA, 
  optionB, 
  optionC, 
 }: LearningInfoProps) {
  return (
    <main className="flex flex-col w-full min-w-0 items-start gap-6 p-6 relative bg-white rounded-2xl border border-solid border-border">
      <header className="flex flex-col items-start gap-2 relative self-stretch w-full flex-[0_0_auto]">
        <h1 className="relative self-stretch font-bold text-black text-2xl">{stepTitle}</h1>
        <p className="relative self-stretch text-body text-base leading-6">
          {introduction}
        </p>
      </header>
      <figure
        className="flex flex-col h-50 items-center justify-center gap-2 relative self-stretch w-full bg-bg rounded-lg overflow-hidden border border-solid border-border"
        aria-label="Step illustration"
      >
        <div className="relative w-fit text-body text-base whitespace-nowrap">{content}</div>
      </figure>

      <QuizField 
        question={question}
        optionA={optionA}
        optionB={optionB}
        optionC={optionC}
      />
    </main>
  );
}
