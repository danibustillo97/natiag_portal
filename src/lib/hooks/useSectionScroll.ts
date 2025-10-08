import { useEffect, useRef, useCallback } from 'react';

interface UseSectionScrollOptions {
  sections: string[];
  duration?: number;
  offset?: number;
}

export function useSectionScroll({ sections, duration = 800, offset = 0 }: UseSectionScrollOptions) {
  const isScrolling = useRef(false);
  const currentSection = useRef(0);

  const scrollToSection = useCallback((sectionIndex: number) => {
    if (isScrolling.current || sectionIndex < 0 || sectionIndex >= sections.length) return;
    
    isScrolling.current = true;
    currentSection.current = sectionIndex;
    
    const element = document.getElementById(sections[sectionIndex]);
    if (element) {
      const elementPosition = element.offsetTop - offset;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
      
      // Permitir scroll después de la animación
      setTimeout(() => {
        isScrolling.current = false;
      }, duration + 100);
    }
  }, [sections, duration, offset]);

  const scrollToNext = useCallback(() => {
    const nextSection = (currentSection.current + 1) % sections.length;
    scrollToSection(nextSection);
  }, [scrollToSection, sections.length]);

  const scrollToPrevious = useCallback(() => {
    const prevSection = currentSection.current === 0 ? sections.length - 1 : currentSection.current - 1;
    scrollToSection(prevSection);
  }, [scrollToSection, sections.length]);

  useEffect(() => {
    let wheelTimeout: NodeJS.Timeout;
    let touchStartY = 0;
    let touchEndY = 0;

    const handleWheel = (e: WheelEvent) => {
      // Verificar si estamos en un formulario o elemento interactivo
      const target = e.target as HTMLElement;
      const isFormElement = target.tagName === 'INPUT' || 
                           target.tagName === 'TEXTAREA' || 
                           target.tagName === 'SELECT' ||
                           target.closest('form') ||
                           target.closest('[data-scroll-disabled]');
      
      if (isFormElement) {
        return; // Permitir scroll normal en formularios
      }
      
      e.preventDefault();
      
      if (isScrolling.current) return;
      
      clearTimeout(wheelTimeout);
      wheelTimeout = setTimeout(() => {
        if (e.deltaY > 0) {
          scrollToNext();
        } else {
          scrollToPrevious();
        }
      }, 50);
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      touchEndY = e.changedTouches[0].clientY;
      const diff = touchStartY - touchEndY;
      
      if (Math.abs(diff) > 50 && !isScrolling.current) {
        if (diff > 0) {
          scrollToNext();
        } else {
          scrollToPrevious();
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isScrolling.current) return;
      
      switch (e.key) {
        case 'ArrowDown':
        case 'PageDown':
          e.preventDefault();
          scrollToNext();
          break;
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault();
          scrollToPrevious();
          break;
        case 'Home':
          e.preventDefault();
          scrollToSection(0);
          break;
        case 'End':
          e.preventDefault();
          scrollToSection(sections.length - 1);
          break;
      }
    };

    // Agregar event listeners
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(wheelTimeout);
    };
  }, [scrollToNext, scrollToPrevious, scrollToSection, sections.length]);

  return {
    scrollToSection,
    scrollToNext,
    scrollToPrevious,
    currentSection: currentSection.current
  };
}
