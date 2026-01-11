
import React, { useState, useEffect } from 'react';
import { PresentationLayout } from './components/PresentationLayout';
import { SlideContent } from './components/SlideContent';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Why is everyone watching the same game?",
      subtitle: "Made by Snigdha Bose & Kshitij Srivastava",
      content: "Traditional broadcasting delivers a one-size-fits-all experience. While modern platforms personalize feeds based on user interest, sports broadcasts remain static. We ask: why should every viewer see the same camera angle?",
      type: "intro"
    },
    {
      title: "Own Goal: Personalized Broadcasting",
      subtitle: "Dynamic direction powered by AI.",
      content: "We analyze the viewer's preferences and the game's live action simultaneously. Every moment is a conscious selection made to match what the individual viewer values most.",
      type: "feature"
    },
    {
      title: "The Architecture of Personalization",
      subtitle: "Mapping personas to video embeddings.",
      content: "Our system utilizes TwelveLabs Marengo to bridge the gap between user intent and visual content. We create a shared semantic space where text-based personas meet temporal video data.",
      type: "diagram"
    },
    {
      title: "The Real-Time Agent",
      subtitle: "Acting as a digital director.",
      content: "As the game progresses, our agent computes the cosine similarity between the user persona and available camera angles. It selects the optimal feed based on game context and viewer interest.",
      type: "accomplishment"
    },
    {
      title: "Own Goal in Action",
      subtitle: "Live Demo Visualization",
      content: "Watch how the system dynamically switches between camera angles based on the active user persona and game events.",
      type: "demo"
    },
    {
      title: "Key Technical Insights",
      subtitle: "Broadcasting as a recommendation system.",
      content: "Personalized sports is a real-time recommendation system with strict temporal constraints. Foundation models serve as effective reasoning engines for moment-by-moment visual choices.",
      type: "lessons"
    },
    {
      title: "The Vision for Next-Gen Viewing",
      subtitle: "Organic preference learning.",
      content: "Our next phase focuses on inferring preferences from behavior—like volume spikes, replay patterns, and app dwell time. We aim to replace a single universal narrative with a unique story for every fan.",
      type: "vision"
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
  const prevSlide = () => setCurrentSlide((prev) => Math.max(prev - 1, 0));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <PresentationLayout 
      current={currentSlide} 
      total={slides.length}
      onNext={nextSlide}
      onPrev={prevSlide}
    >
      <div className="h-full flex flex-col justify-center items-center px-10">
        <SlideContent slide={slides[currentSlide]} />
        {slides[currentSlide].type === "diagram" && (
          <div className="w-full max-w-5xl mt-8 slide-enter">
            <ArchitectureDiagram />
          </div>
        )}
      </div>
    </PresentationLayout>
  );
};

export default App;
