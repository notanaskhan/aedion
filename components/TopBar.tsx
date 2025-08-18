import { Search } from 'lucide-react';

/**
 * TopBar renders the top navigation bar for the dashboard.  It includes a
 * search input and a placeholder avatar.  On larger screens the sidebar
 * provides navigation, but on mobile the top bar should be extended to
 * include a menu button (not implemented here).  The translucent backdrop
 * helps it stand out against the page content.
 */
export default function TopBar() {
  return (
    <header className="sticky top-0 z-20 w-full backdrop-blur-md border-b border-white/10">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="relative w-full max-w-sm">
          <input
            type="text"
            placeholder="Search..."
            className="w-full rounded-md border border-white/10 bg-white/10 px-10 py-2 text-sm text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
          />
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
        </div>
        <div className="ml-4 flex items-center gap-3">
          <button
            type="button"
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-full bg-purple-600 text-xs font-bold shadow-md"
          >
            AI
          </button>
        </div>
      </div>
    </header>
  );
}