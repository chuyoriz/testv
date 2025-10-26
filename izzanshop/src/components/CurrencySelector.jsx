import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

const CurrencySelector = () => {
  const { currency, changeCurrency, availableCurrencies, countryCode } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      {/* Currency Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 transition-colors"
      >
        <Globe className="w-4 h-4" />
        <span className="font-semibold">{currency}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setIsOpen(false)}
            />
            
            {/* Dropdown Menu */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-neutral-200 z-50 overflow-hidden"
            >
              {/* Header */}
              <div className="px-4 py-3 bg-gradient-to-r from-primary to-secondary text-white">
                <div className="flex items-center space-x-2">
                  <Globe className="w-5 h-5" />
                  <div>
                    <p className="font-bold text-sm">Select Currency</p>
                    <p className="text-xs text-white/80">Auto-detected: {countryCode}</p>
                  </div>
                </div>
              </div>

              {/* Currency List */}
              <div className="max-h-96 overflow-y-auto">
                {availableCurrencies.map(({ code, symbol, rate }) => (
                  <button
                    key={code}
                    onClick={() => {
                      changeCurrency(code);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 hover:bg-neutral-50 transition-colors ${
                      currency === code ? 'bg-primary/10' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{symbol}</span>
                      <div className="text-left">
                        <p className="font-bold text-sm text-neutral-800">{code}</p>
                        <p className="text-xs text-neutral-500">Rate: {rate.toFixed(2)}</p>
                      </div>
                    </div>
                    {currency === code && (
                      <Check className="w-5 h-5 text-primary" />
                    )}
                  </button>
                ))}
              </div>

              {/* Info */}
              <div className="px-4 py-3 bg-neutral-50 border-t border-neutral-200">
                <p className="text-xs text-neutral-600">
                  💡 Prices converted from USD. Actual payment in USD.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CurrencySelector;