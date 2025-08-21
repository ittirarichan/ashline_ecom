import * as React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Category } from '../../types';

type HeroCarouselProps = {
  categories: Category[];
  autoPlayMs?: number;
};

export function HeroCarousel({ categories, autoPlayMs = 5000 }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isLoading, setIsLoading] = React.useState(true);
  const [imageLoadErrors, setImageLoadErrors] = React.useState<Set<string>>(new Set());
  const autoPlayTimerRef = React.useRef<number | null>(null);
  const isHoveringRef = React.useRef(false);

  const totalSlides = categories.length;

  // Set loading to false when categories are available
  React.useEffect(() => {
    if (categories.length > 0) {
      // Give a small delay to allow images to start loading
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [categories]);

  const goTo = React.useCallback((index: number) => {
    if (totalSlides === 0) return;
    const nextIndex = (index + totalSlides) % totalSlides;
    setCurrentIndex(nextIndex);
  }, [totalSlides]);

  const next = React.useCallback(() => {
    goTo(currentIndex + 1);
  }, [currentIndex, goTo]);

  const prev = React.useCallback(() => {
    goTo(currentIndex - 1);
  }, [currentIndex, goTo]);

  const handleImageError = React.useCallback((categoryId: string) => {
    setImageLoadErrors(prev => new Set(prev).add(categoryId));
  }, []);

  React.useEffect(() => {
    if (totalSlides <= 1) return;
    if (isHoveringRef.current) return;
    autoPlayTimerRef.current = window.setTimeout(() => {
      goTo(currentIndex + 1);
    }, autoPlayMs) as unknown as number;
    return () => {
      if (autoPlayTimerRef.current) {
        window.clearTimeout(autoPlayTimerRef.current);
      }
    };
  }, [currentIndex, autoPlayMs, goTo, totalSlides]);

  // Loading state - Splash Screen
  if (isLoading) {
    return (
      <section className="relative w-full h-[70vh] min-h-[500px] bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-white/8 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>
        
        <div className="relative z-10 h-full flex items-center justify-center px-6">
          <div className="text-center max-w-4xl">
            {/* Logo/Brand */}
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-white/20 rounded-full backdrop-blur-sm mb-6">
                <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            
            {/* Main heading with typing effect */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              AshLine
            </h1>
            
            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
              Discover amazing products at unbeatable prices
            </p>
            
            {/* Loading animation */}
            <div className="flex items-center justify-center space-x-2 mb-8">
              <div className="w-3 h-3 bg-white rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-white rounded-full animate-bounce delay-100"></div>
              <div className="w-3 h-3 bg-white rounded-full animate-bounce delay-200"></div>
            </div>
            
            {/* Loading text */}
            <p className="text-lg text-blue-200 font-medium">
              Preparing amazing content for you...
            </p>
          </div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute bottom-8 left-8 text-white/30 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-white/50 rounded-full"></div>
            <span>Loading categories</span>
          </div>
        </div>
      </section>
    );
  }

  // Fallback when no categories
  if (totalSlides === 0) {
    return (
      <section className="relative w-full h-[70vh] min-h-[500px] bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 h-full flex items-center justify-center px-6">
          <div className="text-center max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              Welcome to AshLine
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              Discover amazing products at unbeatable prices
            </p>
            <Link 
              to="/products" 
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Explore Products
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="ml-2 h-5 w-5">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 11-1.414-1.414L13.586 10H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="relative w-full h-[90vh] min-h-[500px] overflow-hidden"
      onMouseEnter={() => { isHoveringRef.current = true; if (autoPlayTimerRef.current) window.clearTimeout(autoPlayTimerRef.current); }}
      onMouseLeave={() => { isHoveringRef.current = false; }}
    >
      <div className="relative h-full w-full">
        {categories.map((category, index) => {
          const isActive = index === currentIndex;
          const hasImageError = imageLoadErrors.has(category.id);
          
          return (
            <div
              key={category.id}
              className={
                `absolute inset-0 transition-opacity duration-700 ease-out ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'}`
              }
              aria-hidden={!isActive}
            >
              <Link to={`/products?category=${category.id}`} className="block w-full h-full">
                <div className="absolute inset-0">
                  {!hasImageError ? (
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover object-center"
                      loading={index === 0 ? 'eager' : 'lazy'}
                      onLoad={() => {
                        if (index === 0) setIsLoading(false);
                      }}
                      onError={() => handleImageError(category.id)}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <div className="text-center text-white">
                        <h3 className="text-4xl font-bold mb-2">{category.name}</h3>
                        <p className="text-xl opacity-90">{category.description}</p>
                      </div>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent" />
                </div>

                <div className="absolute inset-x-0 bottom-0 text-white">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10">
                    <div className="inline-flex items-center mb-3 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs sm:text-sm">
                      Explore category
                    </div>
                    <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow">
                      {category.name}
                    </h2>
                    {category.description && (
                      <p className="mt-2 sm:mt-3 text-base sm:text-lg md:text-xl text-white/85 line-clamp-2 max-w-2xl">
                        {category.description}
                      </p>
                    )}
                    <span className="mt-4 inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-white">
                      Shop {category.name}
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-4">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 11-1.414-1.414L13.586 10H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}

        {/* Controls */}
        {totalSlides > 1 && (
          <>
            <button
              aria-label="Previous slide"
              onClick={prev}
              className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 inline-flex items-center justify-center h-10 w-10 rounded-full bg-black/40 text-white hover:bg-black/60 transition focus:outline-none backdrop-blur z-20"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              aria-label="Next slide"
              onClick={next}
              className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 inline-flex items-center justify-center h-10 w-10 rounded-full bg-black/40 text-white hover:bg-black/60 transition focus:outline-none backdrop-blur z-20"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        {/* Dots */}
        {totalSlides > 1 && (
          <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
            {categories.map((_, index) => (
              <button
                key={index}
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => goTo(index)}
                className={
                  `h-2.5 rounded-full transition-all ${index === currentIndex ? 'w-6 bg-white' : 'w-2.5 bg-white/60 hover:bg-white/80'}`
                }
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}


