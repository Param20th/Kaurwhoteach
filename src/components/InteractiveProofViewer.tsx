import React, { useState } from "react";
import { Lightbulb, CheckCircle2, ChevronRight, Layers } from "lucide-react";

interface ProofModule {
  id: string;
  name: string;
  formula: string;
  category: string;
  whyItMatters: string;
  steps: {
    step: string;
    explanation: string;
    math: string;
  }[];
}

const PROOFS: ProofModule[] = [
  {
    id: "quadratic",
    name: "Quadratic Formula",
    formula: "x = (−b ± √(b² − 4ac)) / 2a",
    category: "Algebra (Classes 9–11)",
    whyItMatters: "Most students dread memorizing the formula. In our classes, students discover it by completing the square in 3 intuitive steps.",
    steps: [
      {
        step: "Step 1: Normalize & Isolate",
        explanation: "Divide the standard form ax² + bx + c = 0 by a, and move the constant term to the right-hand side.",
        math: "x² + (b/a)x = −c/a",
      },
      {
        step: "Step 2: Complete the Geometric Square",
        explanation: "Add (b/2a)² to both sides. The left-hand side transforms into a perfect binomial square.",
        math: "(x + b/2a)² = (b² − 4ac) / 4a²",
      },
      {
        step: "Step 3: Square Root & Solve",
        explanation: "Take the square root of both sides and subtract b/2a. The quadratic formula emerges naturally.",
        math: "x = (−b ± √(b² − 4ac)) / 2a",
      },
    ],
  },
  {
    id: "pythagoras",
    name: "Pythagorean Theorem",
    formula: "a² + b² = c²",
    category: "Geometry (Classes 6–10)",
    whyItMatters: "Rather than a bare rule, we visualize two identical large squares filled with right triangles and compare areas.",
    steps: [
      {
        step: "Step 1: Construct Outer Square",
        explanation: "Build a square of side (a + b). Its total area is (a + b)² = a² + 2ab + b².",
        math: "Area_total = (a + b)²",
      },
      {
        step: "Step 2: Subdivide into Shapes",
        explanation: "Arrange 4 identical right-angled triangles of area (1/2)ab around a tilted inner square of side c.",
        math: "Area_total = 4 × (1/2 ab) + c² = 2ab + c²",
      },
      {
        step: "Step 3: Equate & Cancel 2ab",
        explanation: "Equating both representations: a² + 2ab + b² = 2ab + c². Subtracting 2ab yields the theorem.",
        math: "a² + b² = c²",
      },
    ],
  },
  {
    id: "derivative",
    name: "Calculus Derivative Limit",
    formula: "f'(x) = lim (h→0) [f(x+h) − f(x)] / h",
    category: "Calculus & Vectors (Classes 11–12 & AP)",
    whyItMatters: "Calculus often feels abstract until students grasp that a derivative is simply the slope of a secant line squeezed to an instant.",
    steps: [
      {
        step: "Step 1: Average Rate of Change",
        explanation: "Take two points (x, f(x)) and (x+h, f(x+h)) on a curve. The secant slope is vertical rise over horizontal run.",
        math: "Slope = Δy / Δx = [f(x+h) − f(x)] / h",
      },
      {
        step: "Step 2: Shrink Distance h to Zero",
        explanation: "As h approaches 0, the two points merge into one, and the secant line becomes the tangent line.",
        math: "Instantaneous Slope = lim (h→0) [f(x+h) − f(x)] / h",
      },
      {
        step: "Step 3: Tangent Interpretation",
        explanation: "The limit produces the exact slope of the tangent at point x, representing the instant rate of change.",
        math: "f'(x) = d/dx [f(x)]",
      },
    ],
  },
];

export const InteractiveProofViewer: React.FC = () => {
  const [activeProofId, setActiveProofId] = useState<string>("quadratic");
  const [activeStep, setActiveStep] = useState<number>(0);

  const proof = PROOFS.find((p) => p.id === activeProofId) || PROOFS[0];

  return (
    <div id="pedagogy-demo" className="mt-20 pt-16 border-t border-[#D7B58D]/35 scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A3472F] mb-1.5">
            <Layers className="w-4 h-4 text-[#E86C35]" />
            <span>Interactive Conceptual Classroom Demonstration</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#30251F]">
            How We Teach: Step-by-Step Understanding
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-[#776A60] max-w-md">
          Explore how Ms. Kaur breaks down complex formulas into clear, digestible reasoning that students retain for life.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Topic Tabs */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          {PROOFS.map((p) => {
            const isActive = p.id === activeProofId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setActiveProofId(p.id);
                  setActiveStep(0);
                }}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-white border-[#A3472F] shadow-md shadow-[#A3472F]/5"
                    : "bg-[#FAF7F2]/60 border-[#D7B58D]/40 hover:bg-white/80"
                }`}
              >
                <div className="text-[11px] font-semibold text-[#A3472F] uppercase tracking-wider mb-0.5">
                  {p.category}
                </div>
                <div className="font-display text-base font-semibold text-[#30251F] mb-1">
                  {p.name}
                </div>
                <div className="font-mono text-xs text-[#776A60] truncate">
                  {p.formula}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Side: Step-by-step Interactive Breakdown */}
        <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl border border-[#D7B58D]/50 bg-white shadow-xl shadow-[#30251F]/5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-[#D7B58D]/30">
            <div>
              <span className="text-xs font-semibold text-[#A3472F] uppercase tracking-wider">
                Target Concept
              </span>
              <h4 className="font-display text-xl sm:text-2xl font-medium text-[#30251F]">
                {proof.name}
              </h4>
            </div>
            <div className="font-mono text-sm sm:text-base font-semibold text-[#A3472F] bg-[#FAF7F2] px-4 py-2 rounded-xl border border-[#D7B58D]/40">
              {proof.formula}
            </div>
          </div>

          <div className="mb-6 p-4 rounded-xl bg-[#FAF7F2] border border-[#D7B58D]/30 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-[#E86C35] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#30251F]/90 leading-relaxed font-sans">
              <strong>The Kaurwhoteach Insight:</strong> {proof.whyItMatters}
            </p>
          </div>

          {/* Stepper Tabs */}
          <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
            {proof.steps.map((s, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  activeStep === idx
                    ? "bg-[#A3472F] text-white shadow-sm"
                    : "bg-[#FAF7F2] text-[#776A60] hover:text-[#30251F] border border-[#D7B58D]/30"
                }`}
              >
                {s.step.split(":")[0]}
              </button>
            ))}
          </div>

          {/* Active Step Card */}
          <div className="p-6 rounded-2xl bg-[#FAF7F2]/80 border border-[#D7B58D]/40 min-h-[160px] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#A3472F] mb-1">
                <CheckCircle2 className="w-4 h-4 text-[#E86C35]" />
                <span>{proof.steps[activeStep].step}</span>
              </div>
              <p className="text-sm text-[#30251F] leading-relaxed font-sans mb-4">
                {proof.steps[activeStep].explanation}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-white border border-[#D7B58D]/50 font-display text-base sm:text-lg text-center text-[#A3472F] font-medium tracking-wide">
              {proof.steps[activeStep].math}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between text-xs text-[#776A60]">
            <span>Step {activeStep + 1} of {proof.steps.length}</span>
            <div className="flex items-center gap-2">
              {activeStep < proof.steps.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => prev + 1)}
                  className="inline-flex items-center gap-1 font-semibold text-[#A3472F] hover:text-[#E86C35] transition-colors cursor-pointer"
                >
                  <span>Next Step</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveStep(0)}
                  className="font-semibold text-[#A3472F] hover:text-[#E86C35] transition-colors cursor-pointer"
                >
                  Restart Proof
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
