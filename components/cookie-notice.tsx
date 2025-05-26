"use client";

import React, { useEffect, useState } from 'react';
import { X, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';

export default function CookieNotice() {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    // Check if user has already acknowledged the notice
    const acknowledged = localStorage.getItem('cookie-notice-acknowledged');
    
    // If not, show the notice
    if (!acknowledged) {
      setIsVisible(true);
    }
  }, []);
  
  const handleAcknowledge = () => {
    // Save acknowledgment in localStorage (not a cookie)
    localStorage.setItem('cookie-notice-acknowledged', 'true');
    setIsVisible(false);
  };
  
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4"
        >
          <div className="container mx-auto">
            <div className="bg-white border border-blue-100 rounded-lg shadow-lg p-4 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between">
              <div className="flex items-start mb-4 md:mb-0 pr-8">
                <div className="bg-blue-100 text-blue-700 p-2 rounded-md mr-4 flex-shrink-0">
                  <Info className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Hinweis zur Datenverarbeitung</h3>
                  <p className="text-gray-600 text-sm">
                    Diese Website verwendet keine Cookies oder Tracking-Technologien und speichert keine personenbezogenen Daten.
                    Wir respektieren Ihre Privatsphäre und verzichten bewusst auf jegliche Datenerhebung.
                  </p>
                </div>
              </div>
              <div className="flex space-x-2 ml-auto">
                <Button
                  onClick={handleAcknowledge}
                  className="bg-blue-700 hover:bg-blue-800 text-white py-2 px-4 rounded-md flex-shrink-0"
                >
                  Verstanden
                </Button>
                <button 
                  onClick={handleAcknowledge} 
                  className="text-gray-500 hover:text-gray-700"
                  aria-label="Schließen"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}