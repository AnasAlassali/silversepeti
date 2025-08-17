import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const StoriesCarousel = () => {
  const [currentStory, setCurrentStory] = useState(0);

  const stories = [
    {
      id: 1,
      title: "New Collection",
      thumbnail: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=150&h=150&fit=crop&crop=center",
      isActive: true
    },
    {
      id: 2,
      title: "Behind Scenes",
      thumbnail: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=150&h=150&fit=crop&crop=center",
      isActive: false
    },
    {
      id: 3,
      title: "Customer Love",
      thumbnail: "https://images.unsplash.com/photo-1544376664-80b17f09d399?w=150&h=150&fit=crop&crop=center",
      isActive: false
    },
    {
      id: 4,
      title: "Craftsmanship",
      thumbnail: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=150&h=150&fit=crop&crop=center",
      isActive: false
    },
    {
      id: 5,
      title: "Gold Series",
      thumbnail: "https://images.unsplash.com/photo-1584302179602-e4819d0d51d2?w=150&h=150&fit=crop&crop=center",
      isActive: false
    },
    {
      id: 6,
      title: "Care Tips",
      thumbnail: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=150&h=150&fit=crop&crop=center",
      isActive: false
    }
  ];

  const nextStory = () => {
    setCurrentStory((prev) => (prev + 1) % stories.length);
  };

  const prevStory = () => {
    setCurrentStory((prev) => (prev - 1 + stories.length) % stories.length);
  };

  // Auto-advance stories
  useEffect(() => {
    const interval = setInterval(nextStory, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-12 bg-gradient-to-r from-accent/20 to-gold/20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-serif font-bold text-primary">Our Stories</h3>
          <div className="flex gap-2">
            <button
              onClick={prevStory}
              className="p-2 rounded-full bg-white/50 hover:bg-white/70 transition-colors duration-300"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextStory}
              className="p-2 rounded-full bg-white/50 hover:bg-white/70 transition-colors duration-300"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Stories Container */}
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {stories.map((story, index) => (
            <div
              key={story.id}
              className={`flex-shrink-0 cursor-pointer transition-all duration-300 ${
                index === currentStory ? 'scale-110' : 'scale-100 opacity-70'
              }`}
              onClick={() => setCurrentStory(index)}
            >
              <div className={`relative ${index === currentStory ? 'ring-4 ring-gold' : ''} rounded-full p-1`}>
                <div className="w-20 h-20 rounded-full overflow-hidden">
                  <img
                    src={story.thumbnail}
                    alt={story.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Active Indicator */}
                {index === currentStory && (
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                    <div className="w-2 h-2 bg-gold rounded-full animate-pulse"></div>
                  </div>
                )}
              </div>
              
              <p className="text-xs text-center mt-2 font-medium text-primary max-w-[80px] truncate">
                {story.title}
              </p>
            </div>
          ))}
        </div>

        {/* Story Progress Bar */}
        <div className="mt-6 flex gap-1 justify-center">
          {stories.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === currentStory ? 'bg-gold w-8' : 'bg-muted w-2'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoriesCarousel;