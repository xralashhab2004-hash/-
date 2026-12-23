import {
  Bookmark,
  BookOpen,
  BookOpenText,
  LayoutDashboard,
  Menu,
  MessageSquareText,
  Moon,
  Sun,
  Target,
  Volume2,
  X,
} from 'lucide-react';
import type { AppView } from '@/src/types/learning';

interface SidebarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  accent: 'en-US' | 'en-GB';
  onChangeAccent: (accent: 'en-US' | 'en-GB') => void;
  learnedCount: number;
  totalCount: number;
  completedStoriesCount: number;
  totalStoriesCount: number;
  favoriteCount: number;
  reviewCount: number;
  mobileOpen: boolean;
  onSetMobileOpen: (open: boolean) => void;
}

const NAV_ITEMS: {
  id: AppView;
  labelAr: string;
  labelEn: string;
  icon: typeof LayoutDashboard;
}[] = [
  { id: 'dashboard', labelAr: 'لوحة التقدم', labelEn: 'Dashboard', icon: LayoutDashboard },
  { id: 'library', labelAr: 'مكتبة الجمل', labelEn: 'Expressions', icon: BookOpen },
  { id: 'stories', labelAr: 'القصص التفاعلية', labelEn: 'Stories', icon: BookOpenText },
  { id: 'practice', labelAr: 'التدريب التفاعلي', labelEn: 'Practice Lab', icon: Target },
  { id: 'conversations', labelAr: 'المحادثات الواقعية', labelEn: 'Conversations', icon: MessageSquareText },
  { id: 'saved', labelAr: 'المفضلة والمراجعة', labelEn: 'Saved & Review', icon: Bookmark },
];

export function Sidebar({
  activeView,
  onSelectView,
  theme,
  onToggleTheme,
  accent,
  onChangeAccent,
  learnedCount,
  totalCount,
  completedStoriesCount,
  totalStoriesCount,
  favoriteCount,
  reviewCount,
  mobileOpen,
  onSetMobileOpen,
}: SidebarProps) {
  const masteryPct = totalCount ? Math.round((learnedCount / totalCount) * 100) : 0;

  const handleNav = (id: AppView) => {
    onSelectView(id);
    onSetMobileOpen(false);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white dark:bg-[#111827] border-r border-slate-200 dark:border-slate-800">
      {/* Brand header */}
      <div className="flex items-center justify-between px-6 pt-6 pb-5 border-b border-slate-200/80 dark:border-slate-800">
        <div dir="ltr" className="min-w-0">
          <div className="font-en text-[15px] font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-tight truncate">
            Daily English
          </div>
          <div className="font-en text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
            Real Life Expressions
          </div>
        </div>
        <button
          type="button"
          onClick={() => onSetMobileOpen(false)}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="إغلاق القائمة"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Primary navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-1" aria-label="التنقل الرئيسي">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          const savedTotal = item.id === 'saved' ? favoriteCount + reviewCount : 0;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6E6E] dark:focus-visible:ring-[#2DD4BF] ${
                isActive
                  ? 'bg-[#0D6E6E]/10 dark:bg-[#2DD4BF]/12 text-[#0D6E6E] dark:text-[#2DD4BF] font-semibold'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100 font-medium'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span className="truncate whitespace-nowrap">{item.labelAr}</span>
              </span>
              {savedTotal > 0 ? (
                <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400 shrink-0">
                  {savedTotal}
                </span>
              ) : item.id === 'stories' ? (
                <span className="font-mono-num text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                  {completedStoriesCount}/{totalStoriesCount}
                </span>
              ) : (
                <span
                  dir="ltr"
                  className="font-en text-[11px] text-slate-400 dark:text-slate-500 hidden xl:inline truncate"
                >
                  {item.labelEn}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Progress summary */}
      <div className="px-5 py-4 border-t border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-slate-600 dark:text-slate-400 font-medium">التقدم الإجمالي</span>
          <span className="font-mono-num text-slate-900 dark:text-slate-100 font-semibold">
            {learnedCount} / {totalCount}
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-[#0D6E6E] dark:bg-[#2DD4BF] transition-all duration-300"
            style={{ width: `${masteryPct}%` }}
          />
        </div>
        <div className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 font-mono-num">
          {masteryPct}% مكتمل
        </div>
      </div>

      {/* Audio accent & theme controls */}
      <div className="px-5 py-4 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
            <Volume2 className="w-3.5 h-3.5" />
            <span>النطق</span>
          </span>
          <div
            dir="ltr"
            className="flex items-center gap-0.5 p-0.5 rounded-md bg-slate-100 dark:bg-slate-800"
          >
            <button
              type="button"
              onClick={() => onChangeAccent('en-US')}
              className={`px-2.5 py-1 text-[11px] font-en font-medium rounded whitespace-nowrap shrink-0 transition-colors ${
                accent === 'en-US'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              US
            </button>
            <button
              type="button"
              onClick={() => onChangeAccent('en-GB')}
              className={`px-2.5 py-1 text-[11px] font-en font-medium rounded whitespace-nowrap shrink-0 transition-colors ${
                accent === 'en-GB'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              UK
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 transition-colors whitespace-nowrap shrink-0"
        >
          <span>{theme === 'light' ? 'تفعيل الوضع الليلي' : 'تفعيل الوضع النهاري'}</span>
          {theme === 'light' ? (
            <Moon className="w-4 h-4 shrink-0" />
          ) : (
            <Sun className="w-4 h-4 shrink-0" />
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile compact sticky header (well under 15% viewport height) */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between h-14 px-4 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onSetMobileOpen(true)}
          className="p-2 -ml-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="فتح القائمة"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span
          dir="ltr"
          className="font-en text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap"
        >
          Daily English Expressions
        </span>
        <button
          type="button"
          onClick={onToggleTheme}
          className="p-2 -mr-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label={theme === 'light' ? 'الوضع الليلي' : 'الوضع النهاري'}
        >
          {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>
      </header>

      {/* Desktop fixed left sidebar */}
      <aside className="hidden lg:block fixed left-0 top-0 bottom-0 w-72 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-[1px]"
            onClick={() => onSetMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full shadow-xl z-10">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
