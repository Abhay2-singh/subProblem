import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell, BellOff, Search, Calendar, Plus, Archive, Shield, User,
  CheckCircle, AlertTriangle, Info, Pin, X, Award,
  Briefcase, GraduationCap, Trophy, Home, FileText, Send, Trash2, SlidersHorizontal
} from 'lucide-react';
import { mockNotices, Notice } from './noticesData';
import { cn } from './utils/cn';

// Categories definitions with icons and colors
const CATEGORIES = [
  { name: 'Academic', icon: GraduationCap, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
  { name: 'Placement', icon: Briefcase, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
  { name: 'Events', icon: Trophy, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200' },
  { name: 'Scholarships', icon: Award, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
  { name: 'Sports', icon: Trophy, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' },
  { name: 'Hostel', icon: Home, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200' },
  { name: 'General', icon: FileText, color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
];

const URGENCY_LEVELS = [
  { name: 'Normal', icon: Info, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
  { name: 'Important', icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
  { name: 'Urgent', icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
];

export default function App() {
  const [role, setRole] = useState<'student' | 'admin'>('student');
  const [notices, setNotices] = useState<Notice[]>(mockNotices);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedUrgency, setSelectedUrgency] = useState<string | null>(null);
  const [viewArchived, setViewArchived] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [subscribedCategories, setSubscribedCategories] = useState<string[]>([]);
  const [notificationsPermission, setNotificationsPermission] = useState<string>('default');

  // Push notification toggle
  const toggleCategorySubscription = (categoryName: string) => {
    setSubscribedCategories(prev =>
      prev.includes(categoryName)
        ? prev.filter(c => c !== categoryName)
        : [...prev, categoryName]
    );
    
    // Simulate web push subscription
    if (notificationsPermission !== 'granted') {
      requestNotificationPermission();
    } else {
      showToast(`Subscribed to ${categoryName} notifications!`, 'success');
    }
  };

  const requestNotificationPermission = () => {
    if ('Notification' in window) {
      Notification.requestPermission().then(permission => {
        setNotificationsPermission(permission);
        if (permission === 'granted') {
          showToast('Notifications enabled!', 'success');
        }
      });
    } else {
      setNotificationsPermission('unsupported');
    }
  };

  useEffect(() => {
    if ('Notification' in window) {
      setNotificationsPermission(Notification.permission);
    }
  }, []);

  const showToast = (message: string, type: 'success' | 'warning' | 'info' = 'info') => {
    // In-app visual notification
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);

    // If permission is granted, also show system notification
    if (notificationsPermission === 'granted') {
      new Notification("Campus Notice Board", {
        body: message,
        icon: "https://cdn-icons-png.flaticon.com/512/3119/3119338.png"
      });
    }
  };

  const [toasts, setToasts] = useState<{ id: number; message: string; type: string }[]>([]);

  const today = useMemo(() => new Date().toISOString().split('T')[0], []);

  // Filter logic
  const filteredNotices = useMemo(() => {
    return notices.filter(notice => {
      const isExpired = notice.expiryDate < today;
      
      // Separate live vs archived
      if (viewArchived && !isExpired) return false;
      if (!viewArchived && isExpired) return false;

      // Category filter
      if (selectedCategory && notice.category !== selectedCategory) return false;

      // Urgency filter
      if (selectedUrgency && notice.urgency !== selectedUrgency) return false;

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const inTitle = notice.title.toLowerCase().includes(query);
        const inDesc = notice.description.toLowerCase().includes(query);
        const inAuthor = notice.author.toLowerCase().includes(query);
        if (!inTitle && !inDesc && !inAuthor) return false;
      }

      return true;
    });
  }, [notices, searchQuery, selectedCategory, selectedUrgency, viewArchived, today]);

  // Pinned Notices
  const pinnedNotices = useMemo(() => {
    return notices.filter(n => n.isPinned && n.expiryDate >= today).slice(0, 3);
  }, [notices, today]);

  const nonPinnedFilteredNotices = useMemo(() => {
    return filteredNotices.filter(n => !n.isPinned);
  }, [filteredNotices]);

  // Handle New Notice
  const handleCreateNotice = (newNotice: Omit<Notice, 'id' | 'date'>) => {
    const notice: Notice = {
      ...newNotice,
      id: `n${Date.now()}`,
      date: today,
    };
    setNotices(prev => [notice, ...prev]);
    setIsCreating(false);
    showToast(`New Notice Posted: ${notice.title}`, 'success');

    // Simulate FCM delivery to subscribers
    if (subscribedCategories.includes(notice.category)) {
      setTimeout(() => {
        if (notificationsPermission === 'granted') {
          new Notification(`Alert: New ${notice.category} Notice`, {
            body: notice.title,
          });
        }
      }, 1000);
    }
  };

  const handleDeleteNotice = (id: string) => {
    setNotices(prev => prev.filter(n => n.id !== id));
    showToast('Notice deleted successfully', 'warning');
  };

  const handlePinNotice = (id: string) => {
    setNotices(prev => prev.map(n => {
      if (n.id === id) {
        return { ...n, isPinned: !n.isPinned };
      }
      return n;
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* App Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-indigo-600 text-white rounded-xl">
              <GraduationCap className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">SmartNotice</h1>
              <p className="text-xs text-slate-500">Campus Digital Notice Board</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Search Box */}
            <div className="relative w-64 md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search notices, authors..."
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Role Switcher Toggle */}
            <div className="flex bg-slate-100 p-1 rounded-lg">
              <button
                onClick={() => { setRole('student'); setViewArchived(false); }}
                className={cn(
                  "flex items-center space-x-1 text-xs px-3 py-1.5 rounded-md font-medium transition-all",
                  role === 'student' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                )}
              >
                <User className="w-3.5 h-3.5" />
                <span>Student</span>
              </button>
              <button
                onClick={() => { setRole('admin'); setViewArchived(false); }}
                className={cn(
                  "flex items-center space-x-1 text-xs px-3 py-1.5 rounded-md font-medium transition-all",
                  role === 'admin' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                )}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Admin</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Sidebar Controls */}
        <aside className="lg:col-span-1 space-y-6">
          
          {/* Create Notice for Admin */}
          {role === 'admin' && (
            <button
              onClick={() => setIsCreating(true)}
              className="w-full py-3 bg-indigo-600 text-white rounded-xl flex items-center justify-center space-x-2 font-medium hover:bg-indigo-700 transition shadow-md shadow-indigo-100"
            >
              <Plus className="w-5 h-5" />
              <span>Post New Notice</span>
            </button>
          )}

          {/* Categories Selector with Push Subscription for students */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-800 mb-4 flex items-center space-x-2">
              <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
              <span>Categories</span>
            </h2>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedCategory(null)}
                className={cn(
                  "w-full flex justify-between items-center text-sm p-2.5 rounded-lg transition-all",
                  selectedCategory === null ? "bg-indigo-50 text-indigo-700 font-medium" : "text-slate-600 hover:bg-slate-50"
                )}
              >
                <span>All Notices</span>
              </button>
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isSubscribed = subscribedCategories.includes(cat.name);
                return (
                  <div key={cat.name} className="flex items-center group">
                    <button
                      onClick={() => setSelectedCategory(cat.name)}
                      className={cn(
                        "flex-1 flex items-center space-x-2 text-sm p-2.5 rounded-lg transition-all",
                        selectedCategory === cat.name ? "bg-indigo-50 text-indigo-700 font-medium" : "text-slate-600 hover:bg-slate-50"
                      )}
                    >
                      <Icon className={cn("w-4 h-4", cat.color)} />
                      <span>{cat.name}</span>
                    </button>
                    {role === 'student' && (
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleCategorySubscription(cat.name); }}
                        className={cn(
                          "ml-1 p-2 rounded-lg transition-colors flex items-center justify-center",
                          isSubscribed ? "text-indigo-600 bg-indigo-50" : "text-slate-400 opacity-0 group-hover:opacity-100 hover:bg-slate-100 hover:text-slate-600"
                        )}
                        title={isSubscribed ? "Unsubscribe from push notifications" : "Subscribe to push notifications"}
                      >
                        {isSubscribed ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Urgency and Archive Selectors */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-800 mb-4">Urgency Level</h2>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedUrgency(null)}
                className={cn(
                  "w-full flex justify-between items-center text-sm p-2.5 rounded-lg transition-all",
                  selectedUrgency === null ? "bg-indigo-50 text-indigo-700 font-medium" : "text-slate-600 hover:bg-slate-50"
                )}
              >
                <span>Any Urgency</span>
              </button>
              {URGENCY_LEVELS.map((urg) => (
                <button
                  key={urg.name}
                  onClick={() => setSelectedUrgency(urg.name)}
                  className={cn(
                    "w-full flex items-center space-x-2 text-sm p-2.5 rounded-lg transition-all",
                    selectedUrgency === urg.name ? "bg-indigo-50 text-indigo-700 font-medium" : "text-slate-600 hover:bg-slate-50"
                  )}
                >
                  <span className={cn("w-2 h-2 rounded-full", urg.bg, "border", urg.border)} />
                  <span>{urg.name}</span>
                </button>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100">
              <button
                onClick={() => setViewArchived(!viewArchived)}
                className={cn(
                  "w-full flex items-center justify-center space-x-2 text-sm p-2.5 rounded-lg transition-all",
                  viewArchived ? "bg-slate-200 text-slate-800 font-medium" : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                )}
              >
                <Archive className="w-4 h-4" />
                <span>{viewArchived ? "View Live Board" : "View Archive"}</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Feed Area */}
        <main className="lg:col-span-3 space-y-6">
          {/* Notification Banner about simulated features */}
          {role === 'student' && notificationsPermission !== 'granted' && (
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200 p-4 rounded-xl flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Bell className="w-6 h-6 text-indigo-600" />
                <div>
                  <h3 className="font-semibold text-slate-900 text-sm">Stay Updated with Push Notifications</h3>
                  <p className="text-xs text-slate-600">Get alerted for urgent academic and placement notices instantly.</p>
                </div>
              </div>
              <button
                onClick={requestNotificationPermission}
                className="px-4 py-2 bg-indigo-600 text-white text-xs font-medium rounded-lg hover:bg-indigo-700 transition"
              >
                Enable
              </button>
            </div>
          )}

          {/* Pinned Section, only if viewing live board */}
          {!viewArchived && pinnedNotices.length > 0 && !selectedCategory && !selectedUrgency && !searchQuery && (
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <Pin className="w-4 h-4 text-indigo-600 fill-indigo-600" />
                <h2 className="text-sm font-semibold text-slate-800">Top Announcements</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {pinnedNotices.map((notice) => (
                  <NoticeCard
                    key={notice.id}
                    notice={notice}
                    role={role}
                    onDelete={handleDeleteNotice}
                    onPin={handlePinNotice}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Standard Notices Feed */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-sm font-semibold text-slate-800">
                {viewArchived ? "Archived Notices" : "Recent Notices"} ({filteredNotices.length})
              </h2>
              <span className="text-xs text-slate-500">Showing {filteredNotices.length} matching filters</span>
            </div>

            {filteredNotices.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-dashed border-slate-300">
                <FileText className="w-12 h-12 text-slate-300 mb-3" />
                <h3 className="text-slate-800 font-medium">No notices found</h3>
                <p className="text-slate-500 text-sm">Adjust filters or search to view more listings.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* When not searching and no filter, we show non-pinned live to avoid duplication */}
                {(!viewArchived && !selectedCategory && !selectedUrgency && !searchQuery) ? 
                  nonPinnedFilteredNotices.map((notice) => (
                    <NoticeCard
                      key={notice.id}
                      notice={notice}
                      role={role}
                      onDelete={handleDeleteNotice}
                      onPin={handlePinNotice}
                    />
                  )) : 
                  filteredNotices.map((notice) => (
                    <NoticeCard
                      key={notice.id}
                      notice={notice}
                      role={role}
                      onDelete={handleDeleteNotice}
                      onPin={handlePinNotice}
                    />
                  ))
                }
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Notice Creation Modal */}
      <AnimatePresence>
        {isCreating && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h2 className="text-lg font-bold text-slate-900">Create New Notice</h2>
                <button onClick={() => setIsCreating(false)} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <NewNoticeForm onSubmit={handleCreateNotice} onCancel={() => setIsCreating(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Toasts */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col space-y-2">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className={cn(
                "p-4 rounded-xl shadow-lg border w-72 flex items-start space-x-3 bg-white",
                toast.type === 'success' ? 'border-emerald-200' : 
                toast.type === 'warning' ? 'border-amber-200' : 'border-blue-200'
              )}
            >
              {toast.type === 'success' ? <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" /> :
                toast.type === 'warning' ? <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" /> :
                <Info className="w-5 h-5 text-blue-600 flex-shrink-0" />}
              <div>
                <p className="text-sm font-medium text-slate-800">{toast.message}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Subcomponent: Notice Card
function NoticeCard({ notice, role, onDelete, onPin }: { notice: Notice, role: 'student' | 'admin', onDelete: (id: string) => void, onPin: (id: string) => void }) {
  const urgencyObj = URGENCY_LEVELS.find(u => u.name === notice.urgency);
  const catObj = CATEGORIES.find(c => c.name === notice.category);
  const CatIcon = catObj ? catObj.icon : FileText;

  const isExpired = notice.expiryDate < new Date().toISOString().split('T')[0];

  return (
    <motion.div
      layout
      className={cn(
        "bg-white p-5 rounded-2xl border transition-all hover:shadow-md",
        notice.isPinned && !isExpired ? "border-indigo-300 shadow-sm" : "border-slate-200",
        isExpired ? "opacity-75 bg-slate-50/70" : ""
      )}
    >
      <div className="flex justify-between items-start">
        <div className="flex flex-wrap items-center gap-2">
          {notice.isPinned && (
            <span className="flex items-center space-x-1 text-xs px-2 py-1 bg-indigo-100 text-indigo-700 font-semibold rounded-md">
              <Pin className="w-3 h-3 fill-indigo-700" />
              <span>Pinned</span>
            </span>
          )}
          <span className={cn("flex items-center space-x-1 text-xs px-2 py-1 rounded-md font-medium", catObj ? `${catObj.bg} ${catObj.color}` : "bg-slate-100 text-slate-700")}>
            <CatIcon className="w-3 h-3" />
            <span>{notice.category}</span>
          </span>
          <span className={cn("flex items-center space-x-1 text-xs px-2 py-1 rounded-md font-medium", urgencyObj ? `${urgencyObj.bg} ${urgencyObj.color}` : "bg-slate-100 text-slate-700")}>
            <span>{notice.urgency}</span>
          </span>
          {isExpired && (
            <span className="text-xs px-2 py-1 bg-slate-200 text-slate-700 rounded-md font-medium">
              Expired (Archived)
            </span>
          )}
        </div>

        {role === 'admin' && (
          <div className="flex space-x-2">
            <button
              onClick={() => onPin(notice.id)}
              className={cn(
                "p-2 rounded-lg transition-colors",
                notice.isPinned ? "text-indigo-600 bg-indigo-50" : "text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              )}
              title={notice.isPinned ? "Unpin notice" : "Pin notice (top 3)"}
            >
              <Pin className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(notice.id)}
              className="p-2 text-slate-400 hover:bg-slate-100 hover:text-red-600 rounded-lg transition-colors"
              title="Delete notice"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <h3 className="text-base font-bold text-slate-900 mt-3">{notice.title}</h3>
      <p className="text-sm text-slate-600 mt-2 line-clamp-3 md:line-clamp-none">{notice.description}</p>

      {notice.attachmentUrl && (
        <div className="mt-3 p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="w-4 h-4 text-slate-500" />
            <span className="text-xs font-medium text-slate-700">NoticeAttachment.pdf</span>
          </div>
          <a href={notice.attachmentUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-600 hover:underline font-medium">
            View File
          </a>
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col md:flex-row justify-between text-xs text-slate-500 space-y-2 md:space-y-0">
        <div className="flex space-x-4">
          <span>By: <strong className="text-slate-700">{notice.author}</strong></span>
          <span>Posted: {notice.date}</span>
        </div>
        <div className="flex items-center space-x-1">
          <Calendar className="w-3.5 h-3.5" />
          <span>Expires: {notice.expiryDate}</span>
        </div>
      </div>
    </motion.div>
  );
}

// Subcomponent: New Notice Form
function NewNoticeForm({ onSubmit, onCancel }: { onSubmit: (notice: Omit<Notice, 'id' | 'date'>) => void, onCancel: () => void }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Notice['category']>('Academic');
  const [urgency, setUrgency] = useState<Notice['urgency']>('Normal');
  const [expiryDate, setExpiryDate] = useState('');
  const [author, setAuthor] = useState('');
  const [isPinned, setIsPinned] = useState(false);
  const [attachmentUrl, setAttachmentUrl] = useState('');

  const [uploading, setUploading] = useState(false);

  // Simulate Cloudinary Upload
  const handleUploadClick = () => {
    setUploading(true);
    setTimeout(() => {
      setAttachmentUrl('https://example.com/mock-file-upload.pdf');
      setUploading(false);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !expiryDate || !author) return;

    onSubmit({
      title,
      description,
      category,
      urgency,
      expiryDate,
      author,
      isPinned,
      attachmentUrl: attachmentUrl || undefined
    });
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700">Posted By / Faculty Name</label>
          <input
            type="text"
            required
            className="w-full text-sm p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500"
            placeholder="e.g. Dean Office, T&P Cell"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700">Expiry Date</label>
          <input
            type="date"
            required
            className="w-full text-sm p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500"
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-medium text-slate-700">Notice Title</label>
        <input
          type="text"
          required
          className="w-full text-sm p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500"
          placeholder="e.g. Mid Semester Exams Oct 2026"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs font-medium text-slate-700">Detailed Description</label>
        <textarea
          required
          rows={4}
          className="w-full text-sm p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500"
          placeholder="Enter notice details..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Notice['category'])}
            className="w-full text-sm p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.name} value={cat.name}>{cat.name}</option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700">Urgency</label>
          <select
            value={urgency}
            onChange={(e) => setUrgency(e.target.value as Notice['urgency'])}
            className="w-full text-sm p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white"
          >
            {URGENCY_LEVELS.map((urg) => (
              <option key={urg.name} value={urg.name}>{urg.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center space-x-2 pt-2">
        <input
          type="checkbox"
          id="pinned-checkbox"
          checked={isPinned}
          onChange={(e) => setIsPinned(e.target.checked)}
          className="rounded text-indigo-600 focus:ring-indigo-500 h-4 w-4"
        />
        <label htmlFor="pinned-checkbox" className="text-sm font-medium text-slate-700 flex items-center space-x-1">
          <Pin className="w-4 h-4" />
          <span>Pin to Top Announcements</span>
        </label>
      </div>

      <div className="p-4 bg-slate-50 border border-dashed border-slate-300 rounded-lg flex flex-col items-center justify-center">
        {attachmentUrl ? (
          <div className="flex items-center space-x-2 text-emerald-600 text-sm font-medium">
            <CheckCircle className="w-4 h-4" />
            <span>Attachment successfully added!</span>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={handleUploadClick}
              disabled={uploading}
              className="text-xs bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-slate-700 font-medium hover:bg-slate-100 flex items-center space-x-1"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{uploading ? 'Uploading to Cloudinary...' : 'Upload File (Cloudinary Simulation)'}</span>
            </button>
            <p className="text-xs text-slate-400 mt-1.5">PDF or Image (Max 5MB)</p>
          </>
        )}
      </div>

      <div className="pt-4 border-t border-slate-100 flex space-x-3 justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm text-slate-600 font-medium rounded-lg hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 shadow-sm"
        >
          Publish Notice
        </button>
      </div>
    </form>
  );
}
