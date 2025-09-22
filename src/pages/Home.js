import React, { lazy, Suspense } from 'react';
import { InView } from 'react-intersection-observer';


// Import TalentCard component
const TalentCard = lazy(() => import('../components/common/TalentCard'));

// Sample talents data (you should move this to a separate data file later)
// ... existing code ...

const talents = [
  {
    id: 1,
    name: "John Doe",
    category: "Music",
    description: "Professional guitarist with 10 years of experience",
    image: "images/guitar.jpg",
    skills: ["Guitar", "Piano", "Composition"],
    social: {
      Instagram: "https://instagram.com/johndoe",
      YouTube: "https://youtube.com/johndoe"
    }
  },
  {
    id: 2,
    name: "Jane Smith",
    category: "art",
    description: "Contemporary dance performer and choreographer",
    image: "images/art.png",
    skills: ["Contemporary", "Ballet", "Choreography"],
    social: {
      Instagram: "https://instagram.com/janesmith",
      Twitter: "https://twitter.com/janesmith"
    }
  }
];

// ... existing code ...
function Home() {
  return (
    <div className="home">
      <section className="hero animate-fade-in">
        <h1>Showcase Your Talent to the World</h1>
        <p>Join our community of talented individuals and share your passion</p>
      </section>

      <section className="featured-talents">
        <h2 className="animate-slide-in">Featured Talents</h2>
        <div className="talent-grid">
          {talents && talents.map(talent => (
            <InView key={talent.id} threshold={0.1}>
              {({ inView, ref }) => (
                <div ref={ref}>
                  {inView && (
                    <Suspense fallback={<div className="loading">Loading...</div>}>
                      <TalentCard talent={talent} className="animate-fade-in" />
                    </Suspense>
                  )}
                </div>
              )}
            </InView>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;