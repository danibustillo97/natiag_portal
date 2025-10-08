"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Play, Calendar, Users, MapPin } from 'lucide-react';

interface EventPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  date: string;
  attendees: string;
  location: string;
  category: string;
}

interface EventGalleryProps {
  photos: EventPhoto[];
}

export function EventGallery({ photos }: EventGalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<EventPhoto | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (photo: EventPhoto, index: number) => {
    setSelectedPhoto(photo);
    setCurrentIndex(index);
  };

  const closeModal = () => {
    setSelectedPhoto(null);
  };

  const nextPhoto = () => {
    const nextIndex = (currentIndex + 1) % photos.length;
    setCurrentIndex(nextIndex);
    setSelectedPhoto(photos[nextIndex]);
  };

  const prevPhoto = () => {
    const prevIndex = (currentIndex - 1 + photos.length) % photos.length;
    setCurrentIndex(prevIndex);
    setSelectedPhoto(photos[prevIndex]);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Carnaval': return 'bg-red-500/20 text-red-400 border-red-400/30';
      case 'Concierto': return 'bg-purple-500/20 text-purple-400 border-purple-400/30';
      case 'Festival': return 'bg-green-500/20 text-green-400 border-green-400/30';
      case 'Industrial': return 'bg-blue-500/20 text-blue-400 border-blue-400/30';
      default: return 'bg-amber-500/20 text-amber-400 border-amber-400/30';
    }
  };

  return (
    <>
      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group cursor-pointer"
            onClick={() => openModal(photo, index)}
          >
            <div className="relative overflow-hidden rounded-lg bg-black/50 border border-white/10 hover:border-amber-400/30 transition-all duration-300">
              {/* Placeholder Image */}
              <div className="aspect-video bg-gradient-to-br from-amber-400/20 to-amber-500/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 border border-amber-400/30 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Play className="w-6 h-6 text-amber-400 ml-1" />
                  </div>
                  <h3 className="text-white font-light text-sm tracking-wider">{photo.title}</h3>
                </div>
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-12 h-12 border border-amber-400 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Play className="w-5 h-5 text-amber-400 ml-1" />
                  </div>
                  <p className="text-white text-xs font-light tracking-wider">VER GALERÍA</p>
                </div>
              </div>
              
              {/* Event Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <div className={`inline-block px-2 py-1 rounded-full text-xs font-light tracking-wider border mb-2 ${getCategoryColor(photo.category)}`}>
                  {photo.category}
                </div>
                <div className="flex items-center space-x-4 text-white/60 text-xs">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{photo.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-3 h-3" />
                    <span>{photo.attendees}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3" />
                    <span>{photo.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-[90vh] bg-black/50 border border-white/20 rounded-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={prevPhoto}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextPhoto}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Image Placeholder */}
              <div className="aspect-video bg-gradient-to-br from-amber-400/20 to-amber-500/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 border border-amber-400/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Play className="w-8 h-8 text-amber-400 ml-1" />
                  </div>
                  <h2 className="text-white font-light text-xl tracking-wider mb-2">{selectedPhoto.title}</h2>
                  <p className="text-white/60 text-sm font-light tracking-wide">Galería de fotos del evento</p>
                </div>
              </div>

              {/* Event Details */}
              <div className="p-6">
                <div className={`inline-block px-3 py-1 rounded-full text-sm font-light tracking-wider border mb-4 ${getCategoryColor(selectedPhoto.category)}`}>
                  {selectedPhoto.category}
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-white/60 text-sm">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span className="font-light">{selectedPhoto.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span className="font-light">{selectedPhoto.attendees}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span className="font-light">{selectedPhoto.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
