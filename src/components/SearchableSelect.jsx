import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';

export default function SearchableSelect({ value, onChange, options, placeholder, disabled }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter(opt => 
    opt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div ref={wrapperRef} className={`relative w-full flex-shrink-0 ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`}>
      <div 
        className={`flex items-center justify-between w-full bg-white border border-gray-300 rounded-lg px-2 py-0.5 h-[30px] transition-colors ${disabled ? 'bg-gray-50' : 'cursor-pointer focus-within:border-sky-500'}`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <span className={`text-[10px] md:text-xs truncate ${!value ? 'text-gray-400' : 'text-gray-700'}`}>
          {value || placeholder}
        </span>
        <div className="flex items-center gap-1">
          {value && (
            <X 
              size={11} 
              className="text-gray-400 hover:text-gray-600 cursor-pointer" 
              onClick={(e) => {
                e.stopPropagation();
                onChange('');
              }}
            />
          )}
          <ChevronDown size={12} className="text-gray-400" />
        </div>
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] max-h-56 flex flex-col">
          <div className="p-1.5 border-b border-gray-100 sticky top-0 bg-white rounded-t-lg z-10">
            <div className="relative">
              <Search className="absolute left-2 top-[7px] text-gray-400" size={10} />
              <input
                type="text"
                className="w-full bg-gray-50 border border-gray-200 rounded-md pl-6 pr-2 py-1 text-[10px] focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                autoFocus
              />
            </div>
          </div>
          <div className="overflow-y-auto min-h-0 relative">
            <div 
              className={`px-2 py-1.5 text-[10px] md:text-xs hover:bg-gray-50 cursor-pointer border-b border-gray-50 ${!value ? 'bg-sky-50/50 text-sky-700 font-medium' : 'text-gray-600'}`}
              onClick={() => {
                onChange('');
                setIsOpen(false);
                setSearchTerm('');
              }}
            >
              {placeholder}
            </div>
            {filteredOptions.map((opt) => (
              <div
                key={opt}
                className={`px-2 py-1.5 text-[10px] md:text-xs hover:bg-gray-50 cursor-pointer ${value === opt ? 'bg-sky-50/80 text-sky-700 font-medium' : 'text-gray-700'}`}
                onClick={() => {
                  onChange(opt);
                  setIsOpen(false);
                  setSearchTerm('');
                }}
              >
                {opt}
              </div>
            ))}
            {filteredOptions.length === 0 && (
              <div className="px-2 py-4 text-[10px] text-center text-gray-400 font-medium">
                No results
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
