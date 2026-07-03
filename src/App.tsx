import { useState, useEffect, FormEvent } from 'react';
import { 
  MapPin, Copy, Calendar, Users, Phone, ExternalLink, 
  RefreshCw, WifiOff, Download, Check, Search, Filter, 
  Info, ChevronRight, Clock, Star, Coins, CreditCard, 
  Percent, ArrowRight, X, Heart
} from 'lucide-react';

import { TravelItem, KANSAI_DATABASE, CITIES } from './data';

export default function App() {
  const [selectedCity, setSelectedCity] = useState<'osaka' | 'kyoto' | 'kobe' | 'nara' | 'uji'>('kyoto');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Interactive filters
  const [paymentFilter, setPaymentFilter] = useState<'all' | 'cash' | 'card'>('all');
  const [bookingFilter, setBookingFilter] = useState<'all' | 'none' | 'online' | 'phone'>('all');
  const [crowdFilter, setCrowdFilter] = useState<'all' | 'low' | 'mid' | 'high'>('all');
  
  // Real-time synchronization state
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState('刚刚已同步');
  const [crowdMultiplier, setCrowdMultiplier] = useState(1.0); // allows simulated crowd updates
  
  // Offline cache mechanism simulation
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);
  const [offlinePackVersion, setOfflinePackVersion] = useState('Kansai-Local-V3.4');

  // Booking Concierge Form States
  const [selectedReservationRestaurant, setSelectedReservationRestaurant] = useState<TravelItem | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [guestCount, setGuestCount] = useState('2');
  const [bookingDate, setBookingDate] = useState('2026-07-03');
  const [bookingTime, setBookingTime] = useState('18:30');
  const [specialRequest, setSpecialRequest] = useState('');
  const [isSubmittingBooking, setIsSubmittingBooking] = useState(false);
  
  // Saved bookings (persisted in localstorage)
  const [myBookings, setMyBookings] = useState<{
    id: string;
    restaurantName: string;
    city: string;
    customerName: string;
    guestCount: string;
    date: string;
    time: string;
    status: '代订中' | '代订成功' | '处理失败';
    timestamp: string;
  }[]>([]);

  // Detailed Modal overlay for viewing expanded item metrics
  const [selectedDetailItem, setSelectedDetailItem] = useState<TravelItem | null>(null);
  
  // Visual toast notification alerts
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize and load saved bookings from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('kansai_bookings_v1');
    if (saved) {
      try {
        setMyBookings(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save bookings helper
  const saveBookings = (newBookings: typeof myBookings) => {
    setMyBookings(newBookings);
    localStorage.setItem('kansai_bookings_v1', JSON.stringify(newBookings));
  };

  // Toast feedback triggers
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Handle address copying
  const handleCopyAddress = (item: TravelItem) => {
    try {
      navigator.clipboard.writeText(item.addressJp);
      triggerToast(`📋 已成功复制 ${item.nameZh} 日文原名地址！`);
    } catch (e) {
      // Fallback
      triggerToast(`地址: ${item.addressJp}`);
    }
  };

  // Handle copying custom text with specific toast feedback
  const handleCopyText = (text: string, label: string) => {
    try {
      navigator.clipboard.writeText(text);
      triggerToast(`📋 已成功复制${label}！`);
    } catch (e) {
      triggerToast(`${label}: ${text}`);
    }
  };

  // Simulates refreshing data manually
  const handleTriggerSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      // Randomize traffic levels slightly to show real dynamic data
      setCrowdMultiplier(parseFloat((0.7 + Math.random() * 0.6).toFixed(2)));
      const now = new Date();
      setLastSyncTime(`${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')} 更新`);
      triggerToast('📡 实时大客流数据、社媒提及频次已同步更新！');
    }, 1200);
  };

  // Simulates downloading of offline maps packages
  const handleDownloadOfflinePackage = () => {
    setDownloadProgress(0);
    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev === null) return null;
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDownloadProgress(null);
            setOfflinePackVersion(`Kansai-Local-V${(Math.random() + 3.4).toFixed(1)}`);
            triggerToast('💾 关西全区域离线大文本、多语言地址数据包缓存成功！');
          }, 500);
          return 100;
        }
        return prev + 15;
      });
    }, 150);
  };

  // Handle submitting phone reservation
  const handleConfirmReservationSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      triggerToast('⚠️ 请填写预订人姓名与联系电话！');
      return;
    }
    setIsSubmittingBooking(true);
    
    setTimeout(() => {
      const newBooking = {
        id: `book-${Date.now()}`,
        restaurantName: selectedReservationRestaurant?.nameZh || '未知店铺',
        city: selectedReservationRestaurant?.city || 'kyoto',
        customerName,
        guestCount,
        date: bookingDate,
        time: bookingTime,
        status: '代订中' as const,
        timestamp: new Date().toLocaleTimeString()
      };
      
      const updated = [newBooking, ...myBookings];
      saveBookings(updated);
      setIsSubmittingBooking(false);
      setSelectedReservationRestaurant(null);
      
      // Auto success transition simulator
      triggerToast('✨ 电话代订申请已提交！人工客服正在接单与 Tabelog 验证...');
      
      // Auto succeed in 8 seconds to demonstrate real interactive loop
      setTimeout(() => {
        setMyBookings((currentBookings) => {
          const matched = currentBookings.map(b => {
            if (b.id === newBooking.id) {
              return { ...b, status: '代订成功' as const };
            }
            return b;
          });
          localStorage.setItem('kansai_bookings_v1', JSON.stringify(matched));
          return matched;
        });
        triggerToast(`🎉 恭喜！《${newBooking.restaurantName}》代订成功！已收到席位确认。`);
      }, 7000);

      // Reset fields
      setCustomerName('');
      setCustomerPhone('');
      setSpecialRequest('');
    }, 1000);
  };

  // Filter and display logic
  const filteredData = KANSAI_DATABASE.filter(item => {
    // City filter
    if (item.city !== selectedCity) return false;
    
    // Search query filter
    if (searchQuery) {
      const matchText = searchQuery.toLowerCase();
      const matchTitle = item.nameZh.toLowerCase().includes(matchText) || 
                         item.nameJp.toLowerCase().includes(matchText) ||
                         item.address.toLowerCase().includes(matchText) ||
                         (item.category && item.category.toLowerCase().includes(matchText));
      if (!matchTitle) return false;
    }
    
    // Payment filter
    if (item.type === 'attraction' && paymentFilter !== 'all') {
      if (item.payment !== paymentFilter) return false;
    }
    
    // Booking filter
    if (item.type === 'restaurant' && bookingFilter !== 'all') {
      if (item.booking !== bookingFilter) return false;
    }
    
    // Crowd filter
    if (item.type === 'shopping' && crowdFilter !== 'all') {
      if (item.crowdLevel !== crowdFilter) return false;
    }
    
    return true;
  });

  const attractions = filteredData.filter(i => i.type === 'attraction');
  const restaurants = filteredData.filter(i => i.type === 'restaurant');
  const shoppings = filteredData.filter(i => i.type === 'shopping');

  return (
    <div className="min-h-screen bg-[#F5F2ED] text-[#2D2A26] font-sans flex flex-col selection:bg-[#5A5A40]/20 selection:text-[#2D2A26]">
      
      {/* Dynamic Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#2D2A26] text-[#F5F2ED] px-6 py-4 rounded-xl shadow-xl border border-[#E5E1D8]/20 text-sm max-w-md flex items-center gap-3 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <p className="font-medium leading-relaxed">{toastMessage}</p>
        </div>
      )}

      {/* Brand Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-[#E5E1D8] sticky top-0 z-30 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Logo & Slogan */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#5A5A40] rounded-xl flex items-center justify-center shadow-inner shrink-0 transform hover:rotate-6 transition-transform">
              <span className="text-white font-serif italic text-2xl font-bold">关</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-black tracking-tight text-[#2D2A26]">
                  KANSAI INSIGHT <span className="font-serif italic font-normal text-[#5A5A40]">| 关西大数据指南</span>
                </h1>
                <span className="hidden sm:inline-block bg-[#1A3A3A]/10 text-[#1A3A3A] px-2 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase">
                  BigData V3.4
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-widest text-[#8A847C] font-semibold">
                Precision Travel Decision Engine & Offline Cache
              </p>
            </div>
          </div>

          {/* Quick Stats / Action Bar */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Offline Mode Switch */}
            <button 
              onClick={() => {
                setIsOfflineMode(!isOfflineMode);
                triggerToast(isOfflineMode ? '📡 线上模式开启，数据源实时同步。' : '🔌 离线模拟已开启！可在无网状态下阅读已缓存的日本地址与评分。');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 border ${
                isOfflineMode 
                  ? 'bg-amber-100 text-amber-800 border-amber-200' 
                  : 'bg-white text-gray-600 border-[#E5E1D8] hover:bg-[#F5F2ED]'
              }`}
            >
              {isOfflineMode ? <WifiOff className="w-3.5 h-3.5 text-amber-700" /> : <RefreshCw className={`w-3.5 h-3.5 text-emerald-600 ${isSyncing ? 'animate-spin' : ''}`} />}
              <span>{isOfflineMode ? '已离线查看' : '云端极速连接'}</span>
            </button>

            {/* Sync Trigger */}
            <button 
              onClick={handleTriggerSync}
              disabled={isSyncing || isOfflineMode}
              className="p-1.5 bg-white border border-[#E5E1D8] rounded-full hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed text-[#2D2A26]"
              title="刷新实时数据"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin text-[#5A5A40]' : ''}`} />
            </button>
          </div>

        </div>

        {/* City Filter Navigation Bar */}
        <div className="bg-[#EEEAE3] border-t border-[#E5E1D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1 overflow-x-auto py-2 no-scrollbar">
              <span className="text-[11px] font-bold tracking-wider text-[#8A847C] uppercase mr-3 shrink-0">
                城市沙盒:
              </span>
              {CITIES.map((c) => {
                const active = selectedCity === c.id;
                return (
                  <button
                    key={c.id}
                    id={`city-tab-${c.id}`}
                    onClick={() => {
                      setSelectedCity(c.id);
                      triggerToast(`🗺️ 切换至 ${c.nameZh} 大数据大看板，正在渲染最新热度指标...`);
                    }}
                    className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all shrink-0 ${
                      active
                        ? 'bg-[#5A5A40] text-white shadow-sm font-extrabold'
                        : 'text-[#2D2A26]/80 hover:bg-[#E5E1D8] hover:text-[#2D2A26]'
                    }`}
                  >
                    <span>{c.icon}</span>
                    <span>{c.nameZh}</span>
                    <span className="text-[10px] uppercase tracking-tighter opacity-70 font-normal">
                      {c.nameEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Subheader Search and State Control panel */}
      <section className="bg-white/50 border-b border-[#E5E1D8] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            
            {/* Big Data Info Callout */}
            <div className="flex items-center gap-3">
              <span className="text-xl">📊</span>
              <div>
                <p className="text-xs font-bold text-[#2D2A26]">
                  {CITIES.find(c => c.id === selectedCity)?.nameZh}数据监控周期：
                  <span className="text-[#8B5E34] font-serif italic font-bold">2026-07-02 24h覆盖</span>
                </p>
                <p className="text-[10px] text-gray-500">
                  综合Instagram频次、Tabelog权威算法，客流动态每15分钟循环同步。
                </p>
              </div>
            </div>

            {/* Smart search input */}
            <div className="relative flex-1 max-w-md">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`在${CITIES.find(c => c.id === selectedCity)?.nameZh}中检索店名、地址、特产风味...`}
                className="w-full pl-9 pr-8 py-2 text-xs bg-white border border-[#E5E1D8] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#5A5A40] text-[#2D2A26]"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Main Container Dashboard */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Dynamic Warning Alert about Japan Travel Issues */}
        <div className="mb-8 bg-amber-50/80 border border-amber-100 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 bg-amber-100 text-amber-800 rounded-full flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <h4 className="text-xs font-black text-amber-900 tracking-wide">⚠️ 关西本地避坑指南与支付提醒（核心避坑点）</h4>
              <p className="text-[11px] text-amber-800 leading-relaxed mt-0.5">
                日本诸多千年古寺庙（如京都清水寺、金阁寺等）购入御守、门票时<span className="font-bold underline">仅支持现金支付</span>；同时许多顶级Tabelog星级老铺<span className="font-bold underline">严格推行电话预约制</span>，直接造访易遇闭门。列表页已高亮强提醒！
              </p>
            </div>
          </div>
          {myBookings.length > 0 && (
            <div className="flex items-center gap-2 bg-amber-100/50 px-3 py-1.5 rounded-lg border border-amber-200">
              <span className="text-[10px] text-amber-900 font-bold">
                我的客服代订 🎟️ <span className="text-amber-700 font-serif font-extrabold">{myBookings.length}</span> 单
              </span>
            </div>
          )}
        </div>

        {/* 3-Column Grid representing the Three Core Leaderboards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* ================= COLUMN 1: ATTRACTIONS ================= */}
          <section id="column-attractions" className="flex flex-col gap-6 bg-[#FDFDFD]/40 p-4 rounded-3xl border border-[#E5E1D8]/60 shadow-sm">
            
            {/* Column Header */}
            <div className="flex items-center justify-between border-b-2 border-[#5A5A40] pb-3">
              <div className="flex items-center gap-2">
                <span className="text-lg">🗺️</span>
                <h2 className="font-serif italic text-xl font-bold text-[#2D2A26]">
                  景点大数据排行榜
                </h2>
              </div>
              <span className="text-[10px] font-bold bg-[#5A5A40] text-white px-2.5 py-0.5 rounded-full uppercase tracking-widest">
                Hot 30 Days
              </span>
            </div>

            {/* Column Local Filter */}
            <div className="flex items-center justify-between bg-white/75 p-2 rounded-xl border border-[#E5E1D8]/50">
              <span className="text-[10px] font-bold text-gray-500">支付避坑筛选:</span>
              <div className="flex gap-1">
                {(['all', 'cash', 'card'] as const).map(p => (
                  <button
                    key={p}
                    onClick={() => setPaymentFilter(p)}
                    className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${
                      paymentFilter === p 
                        ? 'bg-[#5A5A40] text-white shadow-xs' 
                        : 'text-gray-600 hover:bg-[#EEEAE3]'
                    }`}
                  >
                    {p === 'all' ? '全部' : p === 'cash' ? '⚠️ 仅现金' : '💳 信用卡/IC'}
                  </button>
                ))}
              </div>
            </div>

            {/* Attractions Listing */}
            {attractions.length === 0 ? (
              <div className="py-12 text-center text-gray-400 text-xs italic bg-white/40 rounded-2xl border border-dashed border-gray-200">
                没有找到符合该筛选条件的景点
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                {attractions.map((item) => {
                  const isTopOne = item.rank === 1;
                  return (
                    <div 
                      key={item.id} 
                      className={`bg-white rounded-2xl p-4 border transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 ${
                        isTopOne ? 'border-[#5A5A40] ring-1 ring-[#5A5A40]/10' : 'border-[#E5E1D8]'
                      }`}
                    >
                      {/* Top Rank Badge */}
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[10px] font-black tracking-wider px-2 py-0.5 rounded-md ${
                            isTopOne ? 'bg-[#5A5A40] text-white' : 'bg-[#EEEAE3] text-gray-600'
                          }`}>
                            RANK 0{item.rank}
                          </span>
                          <span className="text-[10px] text-gray-500">
                            📡 社媒指数: <span className="font-bold text-[#2D2A26]">{item.volume}提及</span> • <span className="text-[#5A5A40] font-bold">😊 {item.sentiment}% 正向</span>
                          </span>
                        </div>
                        <div className="text-right">
                          {item.payment === 'cash' ? (
                            <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-100 flex items-center gap-1">
                              <span>⚠️ 仅限现金</span>
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100 flex items-center gap-1">
                              <span>💳 支持信用卡/IC卡</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Info and Details */}
                      <div>
                        {/* Name Copy Headers */}
                        <div className="flex flex-col gap-1 mb-2">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-base font-bold text-[#2D2A26]">{item.nameZh}</span>
                            <button
                              onClick={() => handleCopyText(item.nameZh, `《${item.nameZh}》中文名称`)}
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#F5F2ED] hover:bg-[#E5E1D8] text-[9px] text-[#2D2A26] rounded font-semibold transition-colors border border-[#E5E1D8]/50 cursor-pointer"
                              title="复制中文名称"
                            >
                              <Copy className="w-2.5 h-2.5 text-[#5A5A40]" />
                              <span>复制中名</span>
                            </button>
                          </div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-xs text-gray-400 font-mono">{item.nameJp}</span>
                            <button
                              onClick={() => handleCopyText(item.nameJp, `《${item.nameJp}》日文原名`)}
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#F5F2ED] hover:bg-[#E5E1D8] text-[9px] text-[#2D2A26] rounded font-semibold transition-colors border border-[#E5E1D8]/50 cursor-pointer"
                              title="复制日文原名"
                            >
                              <Copy className="w-2.5 h-2.5 text-[#5A5A40]" />
                              <span>复制日名</span>
                            </button>
                          </div>
                        </div>

                        {/* Timing and Live indicator */}
                        <div className="mt-2 flex items-center justify-between text-xs text-gray-600">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{item.hours}</span>
                          </div>
                          <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold">
                            🟢 实时营业中
                          </span>
                        </div>

                        {/* Ticket pricing */}
                        <div className="mt-2 text-xs text-gray-600 flex items-center gap-1.5">
                          <span className="text-gray-400">门票参考:</span>
                          <span className="font-bold text-[#5A5A40]">{item.price}</span>
                        </div>

                        {/* Bilingual Address & Station Details */}
                        <div className="mt-3 bg-[#FBF9F6] rounded-xl p-3 border border-[#E5E1D8]/40 space-y-1.5 text-[11px] text-gray-700">
                          <div className="flex items-start gap-1">
                            <span className="font-semibold text-gray-400 shrink-0">中:</span>
                            <span className="flex-1 text-[#2D2A26] font-medium leading-normal">{item.addressZh}</span>
                          </div>
                          <div className="flex items-start gap-1">
                            <span className="font-semibold text-gray-400 shrink-0">日:</span>
                            <span className="flex-1 text-[#2D2A26]/80 font-mono leading-normal">{item.addressJp}</span>
                          </div>
                          <div className="flex items-start gap-1 pt-1.5 border-t border-dashed border-gray-200">
                            <span className="font-semibold text-[#5A5A40] shrink-0">🚉 交通:</span>
                            <span className="flex-1 text-[#2D2A26] font-medium leading-normal">
                              {item.nearestStationZh} <span className="text-[10px] text-gray-400">({item.nearestStationJp})</span>
                            </span>
                          </div>
                        </div>

                        {/* Interactive Buttons */}
                        <div className="mt-4 pt-3 border-t border-[#EEEAE3] flex gap-2">
                          <button 
                            onClick={() => handleCopyAddress(item)}
                            className="flex-1 py-2 bg-[#F5F2ED] text-[11px] font-extrabold text-[#2D2A26] border border-[#E5E1D8] rounded-lg transition-colors hover:bg-[#EEEAE3] flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <Copy className="w-3 h-3 text-[#5A5A40]" />
                            <span>复制原生地址</span>
                          </button>
                          
                          <button
                            onClick={() => setSelectedDetailItem(item)}
                            className="px-3 py-2 bg-white border border-[#E5E1D8] rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center text-gray-600 cursor-pointer"
                            title="查看详细指数图表"
                          >
                            <Info className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}

          </section>

          {/* ================= COLUMN 2: RESTAURANTS ================= */}
          <section id="column-restaurants" className="flex flex-col gap-6 bg-[#FDFDFD]/40 p-4 rounded-3xl border border-[#E5E1D8]/60 shadow-sm">
            
            {/* Column Header */}
            <div className="flex items-center justify-between border-b-2 border-[#8B5E34] pb-3">
              <div className="flex items-center gap-2">
                <span className="text-lg">🍣</span>
                <h2 className="font-serif italic text-xl font-bold text-[#2D2A26]">
                  美食排行榜 (Tabelog)
                </h2>
              </div>
              <span className="text-[10px] font-bold bg-[#8B5E34] text-white px-2.5 py-0.5 rounded-full uppercase tracking-widest">
                Tabelog Select
              </span>
            </div>

            {/* Column Local Filter */}
            <div className="flex items-center justify-between bg-white/75 p-2 rounded-xl border border-[#E5E1D8]/50">
              <span className="text-[10px] font-bold text-gray-500">预约规则筛选:</span>
              <div className="flex gap-1">
                {(['all', 'none', 'online', 'phone'] as const).map(b => (
                  <button
                    key={b}
                    onClick={() => setBookingFilter(b)}
                    className={`px-1.5 py-1 rounded text-[9px] font-bold transition-all ${
                      bookingFilter === b 
                        ? 'bg-[#8B5E34] text-white shadow-xs' 
                        : 'text-gray-600 hover:bg-[#EEEAE3]'
                    }`}
                  >
                    {b === 'all' ? '全部' : b === 'none' ? '无需预约' : b === 'online' ? '支持在线' : '📞 限电话'}
                  </button>
                ))}
              </div>
            </div>

            {/* Google Restaurant Search Bar */}
            <div className="bg-white/75 p-2 rounded-xl border border-[#E5E1D8]/50 flex gap-1.5 items-center">
              <input
                type="text"
                placeholder="直接在谷歌确认其它餐厅..."
                id="google-restaurant-input"
                className="flex-1 px-2.5 py-1 text-[10px] bg-white border border-[#E5E1D8] rounded-md focus:outline-none focus:ring-1 focus:ring-[#8B5E34] text-[#2D2A26]"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const val = (e.currentTarget as HTMLInputElement).value;
                    if (val.trim()) {
                      const cityName = CITIES.find(c => c.id === selectedCity)?.nameZh || '';
                      window.open(`https://www.google.com/search?q=${encodeURIComponent(val + ' ' + cityName + ' 餐厅')}`, '_blank');
                      triggerToast(`🔍 正在跳转谷歌搜索：${val}`);
                    }
                  }
                }}
              />
              <button
                onClick={() => {
                  const input = document.getElementById('google-restaurant-input') as HTMLInputElement;
                  const val = input?.value;
                  if (val?.trim()) {
                    const cityName = CITIES.find(c => c.id === selectedCity)?.nameZh || '';
                    window.open(`https://www.google.com/search?q=${encodeURIComponent(val + ' ' + cityName + ' 餐厅')}`, '_blank');
                    triggerToast(`🔍 正在跳转谷歌搜索：${val}`);
                  } else {
                    triggerToast('⚠️ 请输入要搜索的餐厅名！');
                  }
                }}
                className="px-2 py-1 bg-[#8B5E34] text-white text-[10px] font-bold rounded-md hover:bg-[#704A28] transition-colors shrink-0"
              >
                谷歌搜索
              </button>
            </div>

            {/* Restaurants Listing */}
            {restaurants.length === 0 ? (
              <div className="py-12 text-center text-gray-400 text-xs italic bg-white/40 rounded-2xl border border-dashed border-gray-200">
                没有找到符合该条件的餐厅
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                {restaurants.map((item) => {
                  const isTopOne = item.rank === 1;
                  return (
                    <div 
                      key={item.id} 
                      className={`bg-white rounded-2xl p-4 border transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 ${
                        isTopOne ? 'border-[#8B5E34] ring-1 ring-[#8B5E34]/10' : 'border-[#E5E1D8]'
                      }`}
                    >
                      {/* Top Rank Badge */}
                      <div className="flex justify-between items-start mb-3">
                        <span className={`text-[10px] font-black tracking-wider px-2 py-0.5 rounded-md ${
                          isTopOne ? 'bg-[#8B5E34] text-white' : 'bg-[#EEEAE3] text-gray-600'
                        }`}>
                          RANK 0{item.rank}
                        </span>
                        
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-[#8B5E34]">
                            <Star className="w-3.5 h-3.5 fill-current" />
                            <span className="text-xs font-extrabold font-serif">Tabelog {item.tabelog}</span>
                            <span className="text-[10px] text-gray-400 font-normal">/ Google {item.google}</span>
                          </div>
                        </div>
                      </div>

                      {/* Cuisine and Name */}
                      <div className="mb-2">
                        <span className="inline-block text-[10px] font-bold text-[#8B5E34] bg-[#8B5E34]/10 px-2 py-0.5 rounded-md mb-1.5">
                          {item.category}
                        </span>
                        
                        {/* Name Copy Headers */}
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-base font-bold text-[#2D2A26]">{item.nameZh}</span>
                            <button
                              onClick={() => handleCopyText(item.nameZh, `《${item.nameZh}》中文名称`)}
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#F5F2ED] hover:bg-[#E5E1D8] text-[9px] text-[#2D2A26] rounded font-semibold transition-colors border border-[#E5E1D8]/50 cursor-pointer"
                              title="复制中文店名"
                            >
                              <Copy className="w-2.5 h-2.5 text-[#8B5E34]" />
                              <span>复制中名</span>
                            </button>
                          </div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-xs text-gray-400 font-mono">{item.nameJp}</span>
                            <button
                              onClick={() => handleCopyText(item.nameJp, `《${item.nameJp}》日文名称`)}
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#F5F2ED] hover:bg-[#E5E1D8] text-[9px] text-[#2D2A26] rounded font-semibold transition-colors border border-[#E5E1D8]/50 cursor-pointer"
                              title="复制日文店名"
                            >
                              <Copy className="w-2.5 h-2.5 text-[#8B5E34]" />
                              <span>复制日名</span>
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Budget and Reservation Metadata Grid */}
                      <div className="grid grid-cols-2 gap-2 my-3">
                        <div className="bg-[#FBF9F6] p-2 rounded-lg border border-[#EEEAE3]">
                          <p className="text-[9px] uppercase font-bold text-gray-400">昼/夜人均预算</p>
                          <p className="text-xs font-extrabold text-gray-700">
                            ☀️ {item.budgetDay} / 🌙 {item.budgetNight}
                          </p>
                        </div>
                        
                        <div className="bg-[#FBF9F6] p-2 rounded-lg border border-[#EEEAE3] flex flex-col justify-center">
                          <p className="text-[9px] uppercase font-bold text-gray-400">预订方式</p>
                          {item.booking === 'none' && (
                            <span className="text-[11px] font-bold text-emerald-700">无需预约(排队)</span>
                          )}
                          {item.booking === 'online' && (
                            <span className="text-[11px] font-bold text-blue-700">🟢 支持在线预约</span>
                          )}
                          {item.booking === 'phone' && (
                            <span className="text-[11px] font-bold text-amber-700">⚠️ 仅限电话预约</span>
                          )}
                        </div>
                      </div>

                      {/* Bilingual Address & Station Details */}
                      <div className="my-3 bg-[#FBF9F6] rounded-xl p-3 border border-[#E5E1D8]/40 space-y-1.5 text-[11px] text-gray-700">
                        <div className="flex items-start gap-1">
                          <span className="font-semibold text-gray-400 shrink-0">中:</span>
                          <span className="flex-1 text-[#2D2A26] font-medium leading-normal">{item.addressZh}</span>
                        </div>
                        <div className="flex items-start gap-1">
                          <span className="font-semibold text-gray-400 shrink-0">日:</span>
                          <span className="flex-1 text-[#2D2A26]/80 font-mono leading-normal">{item.addressJp}</span>
                        </div>
                        <div className="flex items-start gap-1 pt-1.5 border-t border-dashed border-gray-200">
                          <span className="font-semibold text-[#8B5E34] shrink-0">🚉 交通:</span>
                          <span className="flex-1 text-[#2D2A26] font-medium leading-normal">
                            {item.nearestStationZh} <span className="text-[10px] text-gray-400">({item.nearestStationJp})</span>
                          </span>
                        </div>
                      </div>

                      {/* Interactive Buttons */}
                      <div className="pt-3 border-t border-[#EEEAE3] flex flex-col gap-2">
                        {item.booking === 'phone' && (
                          <button
                            onClick={() => setSelectedReservationRestaurant(item)}
                            className="w-full py-2 bg-[#2D2A26] text-white rounded-lg text-xs font-bold hover:bg-black transition-colors flex items-center justify-center gap-1.5"
                          >
                            <Phone className="w-3 h-3 text-[#F5F2ED]" />
                            <span>一键联系中文代订客服</span>
                          </button>
                        )}
                        
                        {item.booking === 'online' && (
                          <a
                            href={item.onlineUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => triggerToast('💡 正在打开第三方在线预订平台 (TableCheck)...')}
                            className="w-full py-2 bg-blue-50 text-blue-800 rounded-lg text-xs font-bold hover:bg-blue-100 transition-colors flex items-center justify-center gap-1.5 border border-blue-200"
                          >
                            <span>前往在线预订通道</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}

                        {item.booking === 'none' && (
                          <button
                            onClick={() => triggerToast(`💡 ${item.nameZh} 通常排队约 20-40分钟，建议错峰 14:00 之后前往！`)}
                            className="w-full py-2 bg-gray-100 text-gray-700 rounded-lg text-xs font-bold hover:bg-gray-200 transition-colors flex items-center justify-center gap-1"
                          >
                            <span>查看排队避坑历史</span>
                          </button>
                        )}

                        <div className="flex gap-2">
                          <button 
                            onClick={() => handleCopyAddress(item)}
                            className="flex-1 py-1.5 bg-[#F5F2ED] text-[10px] font-bold text-[#2D2A26] border border-[#E5E1D8] rounded-md transition-colors hover:bg-[#EEEAE3] flex items-center justify-center gap-1"
                          >
                            <Copy className="w-3 h-3 text-gray-500" />
                            <span>复制</span>
                          </button>
                          
                          <a
                            href={`https://www.google.com/search?q=${encodeURIComponent(item.nameZh + ' ' + item.nameJp + ' ' + (CITIES.find(c => c.id === item.city)?.nameZh || '关西') + ' 餐厅')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => triggerToast(`🔍 正在跳转谷歌确认：《${item.nameZh}》`)}
                            className="flex-1 py-1.5 bg-white text-[10px] font-bold text-blue-600 border border-[#E5E1D8] rounded-md transition-colors hover:bg-blue-50 flex items-center justify-center gap-1"
                          >
                            <Search className="w-3 h-3 text-blue-500" />
                            <span>谷歌确认</span>
                          </a>
                          
                          <button
                            onClick={() => setSelectedDetailItem(item)}
                            className="px-2 py-1.5 bg-white border border-[#E5E1D8] rounded-md text-xs text-gray-500 hover:bg-gray-50 transition-colors"
                          >
                            详情
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}

          </section>

          {/* ================= COLUMN 3: SHOPPING & CROWD FLOW ================= */}
          <section id="column-shopping" className="flex flex-col gap-6 bg-[#FDFDFD]/40 p-4 rounded-3xl border border-[#E5E1D8]/60 shadow-sm">
            
            {/* Column Header */}
            <div className="flex items-center justify-between border-b-2 border-[#1A3A3A] pb-3">
              <div className="flex items-center gap-2">
                <span className="text-lg">🛍️</span>
                <h2 className="font-serif italic text-xl font-bold text-[#2D2A26]">
                  实时人流拥挤看板
                </h2>
              </div>
              <span className="text-[10px] font-bold bg-[#1A3A3A] text-white px-2.5 py-0.5 rounded-full uppercase tracking-widest animate-pulse">
                Live 15m
              </span>
            </div>

            {/* Column Local Filter */}
            <div className="flex items-center justify-between bg-white/75 p-2 rounded-xl border border-[#E5E1D8]/50">
              <span className="text-[10px] font-bold text-gray-500">拥堵度筛选:</span>
              <div className="flex gap-1">
                {(['all', 'low', 'mid', 'high'] as const).map(c => (
                  <button
                    key={c}
                    onClick={() => setCrowdFilter(c)}
                    className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${
                      crowdFilter === c 
                        ? 'bg-[#1A3A3A] text-white shadow-xs' 
                        : 'text-gray-600 hover:bg-[#EEEAE3]'
                    }`}
                  >
                    {c === 'all' ? '全部' : c === 'low' ? '🟢 清闲' : c === 'mid' ? '🟡 舒适' : '🔴 拥挤'}
                  </button>
                ))}
              </div>
            </div>

            {/* Shopping Listing */}
            {shoppings.length === 0 ? (
              <div className="py-12 text-center text-gray-400 text-xs italic bg-white/40 rounded-2xl border border-dashed border-gray-200">
                没有找到符合人流筛选条件的商圈
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                {shoppings.map((item) => {
                  const rawPercent = item.crowdPercent || 50;
                  // Dynamic multiplier applied
                  const currentPercent = Math.min(100, Math.max(5, Math.round(rawPercent * crowdMultiplier)));
                  
                  // Re-evaluate level based on currentPercent
                  let finalLevel: 'high' | 'mid' | 'low' = 'mid';
                  if (currentPercent > 75) finalLevel = 'high';
                  else if (currentPercent < 35) finalLevel = 'low';

                  return (
                    <div 
                      key={item.id} 
                      className={`bg-white rounded-2xl p-4 border transition-all duration-300 hover:shadow-md ${
                        finalLevel === 'high' ? 'border-[#1A3A3A]/40' : 'border-[#E5E1D8]'
                      }`}
                    >
                      {/* Merchant name and Crowd Badge */}
                      <div className="flex justify-between items-start mb-3 gap-2">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-base font-extrabold text-[#2D2A26]">{item.nameZh}</span>
                            <button
                              onClick={() => handleCopyText(item.nameZh, `《${item.nameZh}》中文名称`)}
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#F5F2ED] hover:bg-[#E5E1D8] text-[9px] text-[#2D2A26] rounded font-semibold transition-colors border border-[#E5E1D8]/50 cursor-pointer"
                              title="复制中文名称"
                            >
                              <Copy className="w-2.5 h-2.5 text-[#5A5A40]" />
                              <span>复制中名</span>
                            </button>
                          </div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-xs text-gray-400 font-mono">{item.nameJp}</span>
                            <button
                              onClick={() => handleCopyText(item.nameJp, `《${item.nameJp}》日文原名`)}
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#F5F2ED] hover:bg-[#E5E1D8] text-[9px] text-[#2D2A26] rounded font-semibold transition-colors border border-[#E5E1D8]/50 cursor-pointer"
                              title="复制日文原名"
                            >
                              <Copy className="w-2.5 h-2.5 text-[#5A5A40]" />
                              <span>复制日名</span>
                            </button>
                          </div>
                        </div>

                        {finalLevel === 'high' && (
                          <span className="text-[10px] font-bold px-2.5 py-1 bg-red-100 text-red-700 rounded-md border border-red-200 animate-pulse shrink-0">
                            🔴 拥挤不堪
                          </span>
                        )}
                        {finalLevel === 'mid' && (
                          <span className="text-[10px] font-bold px-2.5 py-1 bg-amber-100 text-amber-700 rounded-md border border-amber-200 shrink-0">
                            🟡 舒适体感
                          </span>
                        )}
                        {finalLevel === 'low' && (
                          <span className="text-[10px] font-bold px-2.5 py-1 bg-emerald-100 text-emerald-700 rounded-md border border-emerald-200 shrink-0">
                            🟢 清闲错峰
                          </span>
                        )}
                      </div>

                      {/* Visual Progress Bar */}
                      <div className="space-y-1 mb-4">
                        <div className="flex justify-between text-[10px] font-bold text-gray-500">
                          <span>实时商圈负荷饱和度</span>
                          <span className={finalLevel === 'high' ? 'text-red-600' : finalLevel === 'mid' ? 'text-amber-600' : 'text-emerald-600'}>
                            {currentPercent}%
                          </span>
                        </div>
                        <div className="w-full h-3 bg-[#EEEAE3] rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-700 ${
                              finalLevel === 'high' ? 'bg-red-500' : finalLevel === 'mid' ? 'bg-amber-500' : 'bg-emerald-500'
                            }`}
                            style={{ width: `${currentPercent}%` }}
                          />
                        </div>
                      </div>

                      {/* Best time advice card */}
                      <div className="bg-[#F5F2ED] p-3 rounded-xl flex items-start gap-2 border border-[#E5E1D8]/40">
                        <span className="text-base shrink-0 mt-0.5">💡</span>
                        <div>
                          <p className="text-[11px] leading-relaxed text-[#2D2A26]">
                            {item.suggestion}
                          </p>
                          <p className="text-[9px] text-[#8B5E34] font-semibold mt-1">
                            ⏰ 建议错峰时段：上午 10:00 前 / 晚上 20:30 后
                          </p>
                        </div>
                      </div>

                      {/* Bilingual Address & Station Details */}
                      <div className="mt-3 bg-[#FBF9F6] rounded-xl p-3 border border-[#E5E1D8]/40 space-y-1.5 text-[11px] text-gray-700">
                        <div className="flex items-start gap-1">
                          <span className="font-semibold text-gray-400 shrink-0">中:</span>
                          <span className="flex-1 text-[#2D2A26] font-medium leading-normal">{item.addressZh}</span>
                        </div>
                        <div className="flex items-start gap-1">
                          <span className="font-semibold text-gray-400 shrink-0">日:</span>
                          <span className="flex-1 text-[#2D2A26]/80 font-mono leading-normal">{item.addressJp}</span>
                        </div>
                        <div className="flex items-start gap-1 pt-1.5 border-t border-dashed border-gray-200">
                          <span className="font-semibold text-[#5A5A40] shrink-0">🚉 交通:</span>
                          <span className="flex-1 text-[#2D2A26] font-medium leading-normal">
                            {item.nearestStationZh} <span className="text-[10px] text-gray-400">({item.nearestStationJp})</span>
                          </span>
                        </div>
                      </div>

                      {/* Tax free and discounts details footer of card */}
                      <div className="mt-4 pt-3 border-t border-[#EEEAE3] grid grid-cols-2 gap-2 text-center text-xs">
                        <div className="border-r border-[#EEEAE3] pr-2 flex flex-col justify-center">
                          <span className="text-[9px] uppercase tracking-wider text-gray-400 block font-bold">
                            免税支持 (Tax-Free)
                          </span>
                          <span className="font-extrabold text-[#2D2A26] flex items-center justify-center gap-1">
                            {item.taxFree ? (
                              <>
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                <span>支持免税</span>
                              </>
                            ) : (
                              <span className="text-gray-400 font-normal">不支持免税</span>
                            )}
                          </span>
                        </div>

                        <div className="pl-2 flex flex-col justify-center">
                          <span className="text-[9px] uppercase tracking-wider text-gray-400 block font-bold">
                            专属特惠卡
                          </span>
                          <span className="font-extrabold text-[#1A3A3A] text-[11px] flex items-center justify-center gap-0.5">
                            <Percent className="w-3 h-3 text-[#1A3A3A] shrink-0" />
                            <span className="line-clamp-1">{item.discount}</span>
                          </span>
                        </div>
                      </div>

                      {/* Row action button */}
                      <div className="mt-4 pt-3 border-t border-[#EEEAE3] flex gap-2">
                        <button 
                          onClick={() => handleCopyAddress(item)}
                          className="flex-1 py-1.5 bg-[#F5F2ED] text-[10px] font-bold text-[#2D2A26] border border-[#E5E1D8] rounded-lg transition-colors hover:bg-[#EEEAE3] flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Copy className="w-3 h-3 text-[#5A5A40]" />
                          <span>一键复制原地址</span>
                        </button>
                        
                        <button
                          onClick={() => setSelectedDetailItem(item)}
                          className="px-3 py-1.5 bg-white border border-[#E5E1D8] rounded-lg text-xs font-bold text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                          详情
                        </button>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}

          </section>

        </div>

        {/* Saved Concierge Booking History Dashboard */}
        <section id="bookings-dashboard" className="mt-12 bg-white rounded-3xl p-6 border border-[#E5E1D8] shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EEEAE3] pb-4 mb-6">
            <div>
              <h3 className="font-serif italic text-xl font-bold flex items-center gap-2">
                <span>🎟️</span> 专属电话代订客服控制台 (Tabelog Concierge Status)
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                模拟日本本地专属代客预订电话线路。用户提交预订后，客服人员将在后台模拟联系店铺并确认。
              </p>
            </div>
            {myBookings.length > 0 && (
              <button 
                onClick={() => {
                  if (confirm('确认清空所有历史预订记录吗？')) {
                    saveBookings([]);
                    triggerToast('🗑️ 已清空历史预订草稿记录。');
                  }
                }}
                className="text-xs text-red-600 hover:underline font-bold"
              >
                清空预订记录
              </button>
            )}
          </div>

          {myBookings.length === 0 ? (
            <div className="py-12 text-center text-gray-400 text-xs italic bg-[#F5F2ED]/50 rounded-2xl border border-dashed border-[#E5E1D8]">
              当前无活动中的代订申请。点击【美食排行榜】中的《一键联系中文代订客服》体验模拟预订流程。
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {myBookings.map((b) => (
                <div key={b.id} className="bg-[#F9F7F2] rounded-2xl p-4 border border-[#E5E1D8] relative overflow-hidden">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] bg-[#EEEAE3] text-[#2D2A26] font-bold px-2 py-0.5 rounded uppercase tracking-tighter">
                      {CITIES.find(c => c.id === b.city)?.nameZh || b.city} • 电话通道
                    </span>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                      b.status === '代订成功' 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'bg-amber-100 text-amber-800 animate-pulse'
                    }`}>
                      ● {b.status}
                    </span>
                  </div>

                  <h4 className="font-bold text-sm text-[#2D2A26]">{b.restaurantName}</h4>
                  
                  <div className="mt-3 space-y-1 text-xs text-gray-600">
                    <p>👨‍💼 预订人：<span className="font-bold text-[#2D2A26]">{b.customerName}</span></p>
                    <p>👥 席位数：<span className="font-bold text-[#2D2A26]">{b.guestCount} 人席</span></p>
                    <p>📅 预约日期：<span className="font-bold text-[#2D2A26]">{b.date}</span></p>
                    <p>⏰ 时间点：<span className="font-bold text-[#2D2A26]">{b.time}</span></p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E5E1D8]/60 flex items-center justify-between text-[10px] text-gray-400">
                    <span>单号: {b.id.substring(5, 12)}</span>
                    <span>提交时间: {b.timestamp}</span>
                  </div>

                  {/* Confirmation Check Simulation */}
                  {b.status === '代订成功' && (
                    <div className="absolute top-0 right-0 w-8 h-8 bg-emerald-500 text-white rounded-bl-2xl flex items-center justify-center font-bold">
                      ✓
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Offline Cache Simulator Widget Section */}
        <section className="mt-8 bg-[#1A3A3A] text-white rounded-3xl p-6 shadow-md relative overflow-hidden">
          {/* Background graphical lines */}
          <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-white/5 opacity-10 pointer-events-none" />
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-white/20 text-white text-[10px] rounded uppercase font-mono font-bold">
                  LocalStorage Persistence
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span className="text-[11px] text-white/80">已开启本地离线快照备份</span>
              </div>
              <h3 className="font-serif italic text-2xl mt-1.5">
                关西离线缓存控制包 (Offline Tourism Sandbox)
              </h3>
              <p className="text-xs text-white/70 max-w-2xl mt-1 leading-relaxed">
                日本山区或地铁网络极其微弱。App已将关西5城共15个核心榜单的地道翻译、日文拼音地址以及经纬度预测持久化存储。模拟无网出行，可清空缓存包重新载入。
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <button 
                onClick={handleDownloadOfflinePackage}
                disabled={downloadProgress !== null}
                className="bg-white text-[#1A3A3A] font-extrabold text-xs px-5 py-3 rounded-xl shadow-xs hover:bg-gray-100 transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                <span>{downloadProgress !== null ? `正在缓存 (${downloadProgress}%)` : '更新离线缓存数据包'}</span>
              </button>

              <button 
                onClick={() => {
                  localStorage.removeItem('kansai_bookings_v1');
                  setMyBookings([]);
                  triggerToast('🗑️ 本地已缓存大数据库与预订清单清空完成。');
                }}
                className="bg-[#1A3A3A]/30 text-white/80 border border-white/20 hover:border-white/50 text-xs font-bold px-4 py-3 rounded-xl transition-all"
              >
                重置离线测试状态
              </button>
            </div>
          </div>

          {/* Download progress progress-bar simulation */}
          {downloadProgress !== null && (
            <div className="mt-4 w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
              <div className="bg-emerald-400 h-full transition-all" style={{ width: `${downloadProgress}%` }} />
            </div>
          )}
        </section>

      </main>

      {/* ================= MODAL: RESTAURANT PHONE RESERVATION FORM ================= */}
      {selectedReservationRestaurant && (
        <div className="fixed inset-0 bg-[#2D2A26]/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-[#E5E1D8] overflow-hidden animate-scale-up">
            
            {/* Modal Header */}
            <div className="bg-[#8B5E34] text-[#F5F2ED] p-6">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded font-mono">
                    TABELOG PHONE CONCIERGE
                  </span>
                  <h3 className="text-xl font-bold mt-1.5">
                    电话代订客服预约表单
                  </h3>
                </div>
                <button 
                  onClick={() => setSelectedReservationRestaurant(null)}
                  className="p-1 rounded-full bg-black/10 hover:bg-black/20 text-[#F5F2ED]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-white/80 mt-1 leading-relaxed">
                预订店铺：<span className="font-extrabold text-white underline">{selectedReservationRestaurant.nameZh} / {selectedReservationRestaurant.nameJp}</span>
              </p>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleConfirmReservationSubmit} className="p-6 space-y-4">
              
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 flex gap-2.5 text-xs text-amber-800">
                <span className="text-base shrink-0 mt-0.5">ℹ️</span>
                <p>
                  日本餐饮严厉推行<strong>No Show黑名单</strong>，我们会通过日本专线电话代为拨通确认。订座成功后，请您务必按时到场，并当场以日元结算。
                </p>
              </div>

              {/* Guest Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-gray-500 mb-1">
                    预订人姓名 (拼音/英文) *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="例如: ZHOU JINGHAO"
                    className="w-full p-2.5 text-xs bg-[#F5F2ED] border border-[#E5E1D8] rounded-lg focus:ring-1 focus:ring-[#8B5E34] focus:outline-none text-[#2D2A26]"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-black text-gray-500 mb-1">
                    日本/中国联络电话 *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="例如: +81 90-xxxx-xxxx"
                    className="w-full p-2.5 text-xs bg-[#F5F2ED] border border-[#E5E1D8] rounded-lg focus:ring-1 focus:ring-[#8B5E34] focus:outline-none text-[#2D2A26]"
                  />
                </div>
              </div>

              {/* Booking Date and Guest counts */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-black text-gray-500 mb-1">
                    就餐人数 *
                  </label>
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full p-2.5 text-xs bg-[#F5F2ED] border border-[#E5E1D8] rounded-lg focus:outline-none text-[#2D2A26]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                      <option key={n} value={n}>{n} 人席</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black text-gray-500 mb-1">
                    预约就餐日期 *
                  </label>
                  <input
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full p-2.5 text-xs bg-[#F5F2ED] border border-[#E5E1D8] rounded-lg focus:outline-none text-[#2D2A26]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-gray-500 mb-1">
                    时间段 *
                  </label>
                  <input
                    type="time"
                    required
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full p-2.5 text-xs bg-[#F5F2ED] border border-[#E5E1D8] rounded-lg focus:outline-none text-[#2D2A26]"
                  />
                </div>
              </div>

              {/* Special dietary remarks */}
              <div>
                <label className="block text-xs font-black text-gray-500 mb-1">
                  过敏源/特殊就餐备注
                </label>
                <textarea
                  value={specialRequest}
                  onChange={(e) => setSpecialRequest(e.target.value)}
                  placeholder="例如：不吃牛肉、需要禁烟席或靠窗榻榻米。"
                  rows={2}
                  className="w-full p-2.5 text-xs bg-[#F5F2ED] border border-[#E5E1D8] rounded-lg focus:ring-1 focus:ring-[#8B5E34] focus:outline-none text-[#2D2A26]"
                />
              </div>

              {/* Submission Buttons */}
              <div className="pt-4 border-t border-[#EEEAE3] flex gap-3 justify-end text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setSelectedReservationRestaurant(null)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingBooking}
                  className="px-6 py-2.5 bg-[#8B5E34] hover:bg-[#724c29] text-white rounded-lg transition-colors flex items-center gap-1.5"
                >
                  {isSubmittingBooking ? (
                    <>
                      <RefreshCw className="w-4.5 h-4.5 animate-spin" />
                      <span>正在录入并排号...</span>
                    </>
                  ) : (
                    <>
                      <span>提交专线代订申请</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL: BIG DATA DETAILED INSIGHT SHEET ================= */}
      {selectedDetailItem && (
        <div className="fixed inset-0 bg-[#2D2A26]/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-[#E5E1D8] overflow-hidden animate-scale-up">
            
            {/* Header section with distinct premium gradient banner instead of background photo */}
            <div 
              className="bg-gradient-to-br from-[#1A3A3A] to-[#2D2A26] p-6 text-white relative flex flex-col justify-end border-b border-[#E5E1D8]/20"
            >
              <div className="absolute top-4 right-4 z-10">
                <button 
                  onClick={() => setSelectedDetailItem(null)}
                  className="p-1.5 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-xs transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <div>
                <span className="text-[9px] font-bold bg-white/20 backdrop-blur-xs px-2.5 py-1 rounded uppercase tracking-wider">
                  {selectedDetailItem.type === 'attraction' ? '🏞️ 景点热度分析' : selectedDetailItem.type === 'restaurant' ? '🍣 美食雷达指数' : '🛍️ 客流时序数据'}
                </span>
                <h3 className="text-xl font-extrabold mt-2 flex items-center gap-2">
                  {selectedDetailItem.nameZh}
                </h3>
                <p className="text-xs text-white/90 mt-0.5">{selectedDetailItem.nameJp}</p>
              </div>
            </div>

            {/* Detailed stats view */}
            <div className="p-6 space-y-4">
              
              {/* Common info */}
              <div className="space-y-1.5 text-xs text-gray-700 bg-[#FBF9F6] p-4 rounded-2xl border border-[#E5E1D8]/40">
                <div className="flex justify-between items-center border-b border-gray-200/50 py-1.5">
                  <span className="text-gray-400 font-bold">地区 / 城市:</span>
                  <span className="font-bold text-[#2D2A26] uppercase">
                    {CITIES.find(c => c.id === selectedDetailItem.city)?.nameZh} ({selectedDetailItem.city})
                  </span>
                </div>
                
                <div className="flex justify-between items-start border-b border-gray-200/50 py-1.5 gap-4">
                  <span className="text-gray-400 font-bold shrink-0">中文地址:</span>
                  <span className="font-semibold text-right text-[#2D2A26]">{selectedDetailItem.addressZh}</span>
                </div>

                <div className="flex justify-between items-start border-b border-gray-200/50 py-1.5 gap-4">
                  <span className="text-gray-400 font-bold shrink-0">日文原名地址:</span>
                  <span className="font-medium text-right text-gray-600 font-mono">{selectedDetailItem.addressJp}</span>
                </div>

                <div className="flex justify-between items-center border-b border-gray-200/50 py-1.5">
                  <span className="text-[#5A5A40] font-bold">🚉 交通 (中):</span>
                  <span className="font-bold text-right text-[#2D2A26]">{selectedDetailItem.nearestStationZh}</span>
                </div>

                <div className="flex justify-between items-center py-1.5">
                  <span className="text-gray-400 font-bold">🚉 駅名 (日):</span>
                  <span className="font-semibold text-right text-gray-500 font-mono">{selectedDetailItem.nearestStationJp}</span>
                </div>
              </div>

              {/* Dynamic parameters for Attractions */}
              {selectedDetailItem.type === 'attraction' && (
                <div className="space-y-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest">
                    📊 30天全平台提及声量细分
                  </h4>
                  
                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between text-[11px] mb-1 font-bold text-gray-600">
                        <span>小红书 / RED Book (提及权重 45%)</span>
                        <span>42% mentions</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-red-400" style={{ width: '42%' }}></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-[11px] mb-1 font-bold text-gray-600">
                        <span>Instagram (高赞生图权重 35%)</span>
                        <span>38% mentions</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-[#8B5E34]" style={{ width: '38%' }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1 font-bold text-gray-600">
                        <span>X (日本推特原声 20%)</span>
                        <span>20% mentions</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-[#1A3A3A]" style={{ width: '20%' }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs p-3 rounded-xl">
                    📈 综合情感正向率高达 <strong>{selectedDetailItem.sentiment}%</strong>。评论提及率高词频为：<em>“拍照极美”</em>, <em>“只收现金买门票”</em>, <em>“下午人超多”</em>。
                  </div>
                </div>
              )}

              {/* Dynamic parameters for Restaurants */}
              {selectedDetailItem.type === 'restaurant' && (
                <div className="space-y-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest">
                    ⭐ 日本点评榜单匹配
                  </h4>
                  
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-white p-3 rounded-xl border border-gray-100">
                      <span className="text-[10px] text-gray-400 block font-bold">Tabelog 原始评分</span>
                      <span className="text-2xl font-serif font-black text-[#8B5E34]">{selectedDetailItem.tabelog}</span>
                      <span className="text-[10px] text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded block mt-1">3.5分以上即神铺</span>
                    </div>

                    <div className="bg-white p-3 rounded-xl border border-gray-100">
                      <span className="text-[10px] text-gray-400 block font-bold">Google Maps 综评</span>
                      <span className="text-2xl font-serif font-black text-gray-700">{selectedDetailItem.google}</span>
                      <span className="text-[10px] text-gray-500 block mt-1">综合境外点评权重</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-gray-500 leading-relaxed text-center italic">
                    此分值系2026年7月每月一更抓取同步，与日本本土用户就餐风评强对齐。
                  </p>
                </div>
              )}

              {/* Dynamic parameters for Shopping */}
              {selectedDetailItem.type === 'shopping' && (
                <div className="space-y-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest">
                    📊 商圈客流分时预测 (全天平均曲线)
                  </h4>
                  
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      <span>09:00 - 11:30 | 🟢 清闲舒适 (最佳采购期)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                      <span>13:00 - 17:30 | 🟡 体感较挤 (旅行团客流高峰)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                      <span>18:00 - 20:30 | 🔴 极度拥挤 (退税排队最长)</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-gray-600 leading-relaxed">
                    💡 <strong>温馨忠告：</strong> {selectedDetailItem.suggestion}
                  </p>
                </div>
              )}

              {/* Closing / Map Actions */}
              <div className="flex gap-3 justify-end text-xs font-bold pt-2 border-t border-gray-100">
                <button
                  onClick={() => {
                    handleCopyAddress(selectedDetailItem);
                  }}
                  className="px-4 py-2 bg-[#F5F2ED] border border-[#E5E1D8] rounded-xl text-gray-700 hover:bg-[#EEEAE3]"
                >
                  复制地址原名
                </button>
                <button
                  onClick={() => {
                    triggerToast(`📍 正在调用 Google 地图接口定位：${selectedDetailItem.nameZh}...`);
                    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedDetailItem.address)}`, '_blank');
                  }}
                  className="px-4 py-2 bg-[#2D2A26] text-white rounded-xl hover:bg-black transition-colors flex items-center gap-1.5"
                >
                  <span>调用 Google Maps 导航</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Footer status bar in Natural Tones design spec */}
      <footer className="mt-auto bg-[#2D2A26] text-white/50 text-[10px] py-4 px-4 sm:px-8 border-t border-[#E5E1D8]/20 tracking-wider">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex flex-wrap items-center gap-4 md:gap-6 justify-center md:justify-start">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              📡 状态: {lastSyncTime}
            </span>
            <span className="flex items-center gap-1">
              <WifiOff className="w-3 h-3" />
              离线数据包: <strong className="text-white/80">{offlinePackVersion}</strong>
            </span>
            <span>💾 缓存已同步: 15个大看板已离线就绪</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-center md:text-right">
            <span>旅行沙盒用户 ID: <strong className="text-white/80">J-2026-KANSAI</strong></span>
            <span>隐私盾机制: Active</span>
          </div>

        </div>
        
        {/* Footnote about Natural theme design */}
        <div className="max-w-7xl mx-auto text-center text-[9px] text-white/30 border-t border-white/5 pt-3 mt-3">
          Designed with 🍃 Natural Tones Theme • KANSAI TRAVEL STRATEGY DECISION TOOL
        </div>
      </footer>

    </div>
  );
}
