import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  TrendingUp,
  Wallet,
  ClipboardList,
  ArrowLeftRight,
  Newspaper,
  Settings,
  DollarSign,
  Euro,
  IndianRupee,
} from 'lucide-react';
import { AiOutlineStock } from 'react-icons/ai';

export function Sidebar({ currency, onCurrencyChange, isOpen, onClose }) {
  const navigationItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: TrendingUp, label: 'Markets', path: '/markets' },
    { icon: Wallet, label: 'Portfolio', path: '/portfolio' },
    { icon: ClipboardList, label: 'Orders', path: '/orders' },
    { icon: ArrowLeftRight, label: 'Compare', path: '/compare' },
    { icon: Newspaper, label: 'News', path: '/news' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  const currencies = [
    { value: 'USD', icon: DollarSign, label: 'USD' },
    { value: 'EUR', icon: Euro, label: 'EUR' },
    { value: 'INR', icon: IndianRupee, label: 'INR' },
  ];

  return (
    <aside
      className={`
        bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800
        fixed lg:static inset-y-0 left-0 z-30
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        w-64 flex flex-col shrink-0
      `}
    >
      <div className="p-6 border-b border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/60">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-blue-600 text-white shadow-sm">
            <AiOutlineStock className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
              FinPulse
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
              Market Dashboard
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.label}>
                <NavLink
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) => `
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl
                    transition-all duration-200 font-medium
                    ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-200 dark:shadow-none'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50/30 dark:bg-gray-900/40 space-y-3">
        <div>
          <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-2.5 px-2">
            Select Currency
          </p>
          <div className="grid grid-cols-1 gap-1">
            {currencies.map((curr) => {
              const Icon = curr.icon;
              const isSelected = currency === curr.value;
              return (
                <button
                  key={curr.value}
                  type="button"
                  onClick={() => onCurrencyChange(curr.value)}
                  className={`
                    w-full flex items-center gap-3 px-3 py-2 rounded-lg
                    transition-all duration-200 border
                    ${
                      isSelected
                        ? 'bg-white dark:bg-gray-800 border-blue-200 dark:border-blue-500/40 text-blue-600 dark:text-blue-400 shadow-sm ring-1 ring-blue-100 dark:ring-0 font-bold'
                        : 'bg-transparent border-transparent text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-200 font-medium'
                    }
                  `}
                >
                  <div
                    className={`p-1 rounded ${
                      isSelected
                        ? 'bg-blue-100 dark:bg-blue-900/50'
                        : 'bg-gray-100 dark:bg-gray-800'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm">{curr.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-[11px] text-gray-400 dark:text-gray-500 px-2 pt-1 border-t border-gray-100 dark:border-gray-800">
          Designed by Vishal Kumar
        </p>
      </div>
    </aside>
  );
}
