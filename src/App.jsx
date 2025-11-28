import React, { useState, useEffect, useRef } from 'react';
import { 
  Check, Flame, Plus, Trash2, Trophy, BarChart, 
  CalendarClock, Lock, SlidersHorizontal, MapPin, Clock, 
  LayoutGrid, ListTodo, ShoppingBag, Coins, Zap, 
  Moon, Cat, Bot, Tent, Crown, Palette, Package, Ghost, User, Shirt,
  DoorOpen, X, Sparkles, Brush, Box, Sprout, Sword, Snowflake, Info, Unlock, Settings, Pencil, Save,
  MessageCircle, Play, Pause, RotateCcw, Coffee, Timer, HelpCircle, ChevronRight, ChevronLeft
} from 'lucide-react';

// --- ASSETS SVG PERSONALIZADOS ---

// 1. TOMATE POMODORO
const TomatoIcon = ({ size = 100, mood = 'focus' }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} className="drop-shadow-xl mx-auto">
    <circle cx="50" cy="55" r="40" fill={mood === 'focus' ? "#ef4444" : "#22c55e"} stroke={mood === 'focus' ? "#b91c1c" : "#15803d"} strokeWidth="2" />
    <ellipse cx="35" cy="40" rx="10" ry="5" fill="white" opacity="0.2" transform="rotate(-45 35 40)" />
    <path d="M50 15 Q35 5 30 25 Q40 25 50 20 Q60 25 70 25 Q65 5 50 15 Z" fill="#16a34a" stroke="#14532d" strokeWidth="1" />
    <path d="M50 20 L50 5" stroke="#14532d" strokeWidth="3" strokeLinecap="round" />
    <circle cx="35" cy="60" r="4" fill="#1e293b" />
    <circle cx="65" cy="60" r="4" fill="#1e293b" />
    {mood === 'focus' ? (
       <path d="M45 65 L55 65" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
    ) : (
       <path d="M40 65 Q50 75 60 65" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
    )}
  </svg>
);

// 2. AVATARES 2D
const CharacterAvatar = ({ id, size = 64, mood = 'normal' }) => {
  const isHappy = mood === 'happy';
  const isFocus = mood === 'focus';
  const containerStyle = { width: size, height: size };
  
  if (id === 'mascot_ghost') {
    return (
      <svg viewBox="0 0 100 100" style={containerStyle} className={`drop-shadow-xl transition-transform duration-500 ${isHappy ? 'animate-bounce' : ''}`}>
        <g transform={isHappy ? "translate(0, -5)" : ""}>
          <path d="M20 85 Q20 25 50 25 Q80 25 80 85 L70 95 L60 85 L50 95 L40 85 L30 95 L20 85" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
          <circle cx="35" cy="50" r="5" fill="#334155" />
          <circle cx="65" cy="50" r="5" fill="#334155" />
          <ellipse cx="30" cy="60" rx="4" ry="2" fill="#fca5a5" opacity="0.6" />
          <ellipse cx="70" cy="60" rx="4" ry="2" fill="#fca5a5" opacity="0.6" />
          {isHappy && <path d="M45 60 Q50 68 55 60" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round" />}
          {isFocus && <path d="M20 40 L80 40" stroke="#ef4444" strokeWidth="4" opacity="0.7" />} 
        </g>
      </svg>
    );
  }
  if (id === 'mascot_cat') {
    return (
      <svg viewBox="0 0 100 100" style={containerStyle} className={`drop-shadow-xl transition-transform duration-500 ${isHappy ? 'animate-bounce' : ''}`}>
        <g transform={isHappy ? "translate(0, -5)" : ""}>
          <path d="M20 35 L15 10 L45 25 Z" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
          <path d="M80 35 L85 10 L55 25 Z" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
          <ellipse cx="50" cy="55" rx="40" ry="35" fill="#fdba74" stroke="#c2410c" strokeWidth="2" />
          <path d="M50 22 L45 35 L50 30 L55 35 Z" fill="#c2410c" />
          <circle cx="35" cy="50" r="6" fill="#1e293b" />
          <circle cx="65" cy="50" r="6" fill="#1e293b" />
          <circle cx="37" cy="48" r="2" fill="white" />
          <circle cx="67" cy="48" r="2" fill="white" />
          <path d="M45 60 L55 60 L50 66 Z" fill="#be185d" />
          <path d="M50 66 Q40 75 30 68" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round"/>
          <path d="M50 66 Q60 75 70 68" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round"/>
          {isFocus && <rect x="25" y="45" width="50" height="10" fill="black" opacity="0.2" rx="5" />} 
        </g>
      </svg>
    );
  }
  
  // Versões simplificadas dos restantes para garantir compatibilidade
  const SimpleAvatar = ({color, body}) => <svg viewBox="0 0 100 100" style={containerStyle} className={isHappy?'animate-bounce':''}><circle cx="50" cy="50" r="40" fill={color} stroke="#334155" strokeWidth="2"/><text x="50" y="65" fontSize="40" textAnchor="middle">{body}</text></svg>;
  if (id === 'mascot_bot') return <SimpleAvatar color="#94a3b8" body="🤖" />;
  if (id === 'mascot_king') return <SimpleAvatar color="#fbbf24" body="👑" />;
  if (id === 'mascot_fox') return <SimpleAvatar color="#ea580c" body="🦊" />;
  if (id === 'mascot_cactus') return <SimpleAvatar color="#22c55e" body="🌵" />;
  if (id === 'mascot_ninja') return <SimpleAvatar color="#1e293b" body="🥷" />;
  
  return <SimpleAvatar color="#cbd5e1" body="👻" />;
};

// --- COMPONENTES DE UI ---
const HelpTip = ({ text, position = 'top' }) => {
  const [visible, setVisible] = useState(false);
  return (
    <span className="relative inline-block ml-1 align-middle z-50">
      <button onClick={(e) => { e.stopPropagation(); setVisible(!visible); }} className="text-slate-400 hover:text-blue-500 transition-colors"><HelpCircle size={14} /></button>
      {visible && (<><div className="fixed inset-0 z-[90]" onClick={() => setVisible(false)}></div><div className={`absolute left-1/2 -translate-x-1/2 mb-2 bg-slate-800 text-white text-[10px] p-2 rounded-lg w-40 z-[100] shadow-xl text-center leading-tight ${position === 'bottom' ? 'top-full mt-2' : 'bottom-full mb-2'}`}>{text}<div className={`absolute left-1/2 -translate-x-1/2 border-4 border-transparent ${position === 'bottom' ? 'bottom-full border-b-slate-800' : 'top-full border-t-slate-800'}`}></div></div></>)}
    </span>
  );
};

const TutorialModal = ({ onClose }) => {
  const [step, setStep] = useState(0);
  const slides = [
    { title: "Bem-vindo! 🚀", text: "Equilibra o teu Trabalho e Hobbies. A app foi feita para telemóvel!", icon: <CharacterAvatar id="mascot_ghost" size={100} mood="happy" /> },
    { title: "Navegação 📱", text: "Usa a barra no fundo do ecrã para mudar entre a Semana, Foco, Perfil e Loja.", icon: <LayoutGrid size={80} className="text-blue-500" /> },
    { title: "Foco & XP 🍅", text: "Ativa o Pomodoro na aba de Foco para ganhares XP extra e subires de nível.", icon: <TomatoIcon size={100} mood="focus" /> },
  ];

  return (
    <div className="fixed inset-0 bg-black/80 z-[110] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-500"></div>
        <div className="mb-6 flex justify-center animate-bounce">{slides[step].icon}</div>
        <h2 className="text-2xl font-black text-slate-800 mb-4">{slides[step].title}</h2>
        <p className="text-slate-600 mb-8 leading-relaxed">{slides[step].text}</p>
        <div className="flex justify-between items-center">
          <div className="flex gap-1">{slides.map((_, i) => (<div key={i} className={`w-2 h-2 rounded-full transition-all ${i === step ? 'bg-blue-500 w-6' : 'bg-slate-200'}`}></div>))}</div>
          <button onClick={() => { if (step < slides.length - 1) setStep(step + 1); else onClose(); }} className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors flex items-center gap-2">{step < slides.length - 1 ? <>Seguinte <ChevronRight size={16}/></> : <>Vamos!</>}</button>
        </div>
      </div>
    </div>
  );
};

// --- APP PRINCIPAL ---
export default function App() {
  const [setupDone, setSetupDone] = useState(false);
  const [activeTab, setActiveTab] = useState('weekly');
  const [shopCategory, setShopCategory] = useState('themes'); 
  const [activePanel, setActivePanel] = useState(null);
  const [selectedWeekDetails, setSelectedWeekDetails] = useState(null); 
  
  const [closetCategory, setClosetCategory] = useState('pets');
  const [showTutorial, setShowTutorial] = useState(false);

  const [editingActivityId, setEditingActivityId] = useState(null);
  const [editActivityName, setEditActivityName] = useState('');
  const [debugUnlockWeek, setDebugUnlockWeek] = useState(false);

  const [pomoMode, setPomoMode] = useState('focus'); 
  const [pomoTime, setPomoTime] = useState(25 * 60); 
  const [isPomoRunning, setIsPomoRunning] = useState(false);
  const [pomoSessions, setPomoSessions] = useState(0); 
  const [configFocus, setConfigFocus] = useState(25);
  const [configBreak, setConfigBreak] = useState(5);
  const [isEditingPomo, setIsEditingPomo] = useState(false);

  const [coins, setCoins] = useState(0);
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [inventory, setInventory] = useState(['mascot_ghost', 'theme_default', 'quote_default']); 
  const [activeTheme, setActiveTheme] = useState('default'); 
  const [activeMascot, setActiveMascot] = useState('mascot_ghost'); 
  const [activeQuote, setActiveQuote] = useState('quote_default'); 
  const [streakFreeze, setStreakFreeze] = useState(0);

  const [activities, setActivities] = useState([]);
  const [streaks, setStreaks] = useState({ work: 0, hobby: 0 });
  const [history, setHistory] = useState([]);
  const [currentWeekStart, setCurrentWeekStart] = useState(null); 
  const [extraTasks, setExtraTasks] = useState([]);

  const [newActivityName, setNewActivityName] = useState('');
  const [newActivityCategory, setNewActivityCategory] = useState('work');
  const [useCustomWeight, setUseCustomWeight] = useState(false); 
  const [newActivityWeight, setNewActivityWeight] = useState(2);
  const [newExtraName, setNewExtraName] = useState('');
  const [newExtraTime, setNewExtraTime] = useState('');
  const [newExtraLocation, setNewExtraLocation] = useState('');
  const [showExtraDetails, setShowExtraDetails] = useState(false);

  const days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  const today = new Date();
  const todayIndex = debugUnlockWeek ? 6 : (today.getDay() + 6) % 7;

  // --- DATA EFFECTS ---
  useEffect(() => {
    let interval = null;
    if (isPomoRunning && pomoTime > 0) {
      interval = setInterval(() => {
        setPomoTime((prev) => prev - 1);
      }, 1000);
    } else if (pomoTime === 0 && isPomoRunning) {
      setIsPomoRunning(false);
      if (pomoMode === 'focus') {
        const newSessions = pomoSessions + 1;
        setPomoSessions(newSessions);
        handleXpGain(50);
        setPomoMode('break');
        setPomoTime(configBreak * 60);
        alert(`🍅 Foco concluído! +50 XP.\nPausa de ${configBreak} min.`);
      } else {
        setPomoMode('focus');
        setPomoTime(configFocus * 60);
        alert("☕ Pausa terminada! De volta ao trabalho?");
      }
    }
    return () => clearInterval(interval);
  }, [isPomoRunning, pomoTime, pomoMode, configBreak, configFocus, pomoSessions]);

  const togglePomo = () => setIsPomoRunning(!isPomoRunning);
  const resetPomo = () => { setIsPomoRunning(false); setPomoMode('focus'); setPomoTime(configFocus * 60); };
  const savePomoSettings = () => { setIsEditingPomo(false); resetPomo(); };
  const formatTime = (seconds) => { const mins = Math.floor(seconds / 60); const secs = seconds % 60; return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`; };

  const LEVEL_TITLES = ["Novato", "Aprendiz", "Praticante", "Focado", "Especialista", "Mestre", "Lenda", "Semideus", "Deus"];
  const getXpForNextLevel = (lvl) => lvl * 150; 
  const handleXpGain = (amount) => {
    let newXp = xp + amount;
    let currentLevel = level;
    let nextLevelXp = getXpForNextLevel(currentLevel);
    while (newXp >= nextLevelXp && currentLevel < 10) {
      newXp -= nextLevelXp; currentLevel++; nextLevelXp = getXpForNextLevel(currentLevel);
      alert(`🎉 LEVEL UP! Nível ${currentLevel}!`);
    }
    if (newXp < 0 && currentLevel > 1) { currentLevel--; newXp = getXpForNextLevel(currentLevel) + newXp; } 
    else if (newXp < 0) newXp = 0;
    setXp(newXp); setLevel(currentLevel);
  };

  const shopItems = [
    { id: 'theme_dark', name: 'Modo Noturno', category: 'themes', price: 300, icon: <Moon size={20}/>, desc: 'Visual escuro.' },
    { id: 'theme_forest', name: 'Floresta Zen', category: 'themes', price: 300, icon: <div className="w-4 h-4 rounded-full bg-green-600"></div>, desc: 'Tons verdes.' },
    { id: 'mascot_cat', name: 'Gato Laranja', category: 'pets', price: 600, icon: <CharacterAvatar id="mascot_cat" size={32}/>, desc: 'Gosta de lasanha.' },
    { id: 'mascot_fox', name: 'Raposa Esperta', category: 'pets', price: 700, icon: <CharacterAvatar id="mascot_fox" size={32}/>, desc: 'Inteligente e ágil.' },
    { id: 'mascot_bot', name: 'Robô-X', category: 'pets', price: 800, icon: <CharacterAvatar id="mascot_bot" size={32}/>, desc: 'Eficiência máxima.' },
    { id: 'quote_focus', name: 'Fala: Foco', category: 'quotes', price: 100, icon: <MessageCircle size={20}/>, desc: '"Foco total!"', content: "Foco total na missão!" },
    { id: 'item_freeze', name: 'Congelar Streak', category: 'items', price: 150, icon: <div className="text-blue-400 text-2xl">❄️</div>, desc: 'Salva o streak.' },
  ];

  const baseItems = [
    { id: 'mascot_ghost', name: 'Fantasma', category: 'pets', icon: <CharacterAvatar id="mascot_ghost" size={32}/> },
    { id: 'theme_default', name: 'Clássico', category: 'themes', icon: <div className="w-4 h-4 rounded-full bg-slate-400"></div> },
    { id: 'quote_default', name: 'Normal', category: 'quotes', icon: <MessageCircle size={20}/>, content: "Olá! Vamos ser produtivos?" }
  ];

  const getActiveQuoteContent = () => {
    const item = [...baseItems, ...shopItems].find(i => i.id === activeQuote);
    return item ? item.content : "...";
  };

  const calculateScoreRaw = (actList, category) => {
    const categoryActs = actList.filter(a => a.category === category);
    if (categoryActs.length === 0) return 0;
    let total = 0, earned = 0;
    categoryActs.forEach(act => { total += (act.weight * 7); earned += (act.weight * act.completed.filter(Boolean).length); });
    return total === 0 ? 0 : Math.round((earned / total) * 100);
  };

  const getMonday = (d) => {
    const date = new Date(d); const day = date.getDay(); const diff = date.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(date.setDate(diff)); monday.setHours(0, 0, 0, 0); return monday.getTime();
  };

  const processWeekEnd = (currentAct, currentStreaks, currentFreezes, lastMon, coinBalance) => {
    const workScore = calculateScoreRaw(currentAct, 'work');
    const hobbyScore = calculateScoreRaw(currentAct, 'hobby');
    let newStreaks = { ...currentStreaks }, availableFreezes = currentFreezes, freezeUsed = false;
    const earnedCoins = workScore + hobbyScore;
    
    if (workScore >= 80) newStreaks.work++;
    else if (availableFreezes > 0) { availableFreezes--; freezeUsed = true; }
    else newStreaks.work = 0;

    if (hobbyScore >= 80) newStreaks.hobby++;
    else if (freezeUsed) { }
    else if (availableFreezes > 0) { availableFreezes--; freezeUsed = true; }
    else newStreaks.hobby = 0;

    return { newStreaks, availableFreezes, freezeUsed, newTotalCoins: coinBalance + earnedCoins, weekRecord: { id: Date.now(), date: new Date(lastMon).toLocaleDateString('pt-PT'), workScore, hobbyScore, workStreak: newStreaks.work, hobbyStreak: newStreaks.hobby, activitiesSnapshot: currentAct }, earnedCoins };
  };

  useEffect(() => {
    const savedData = localStorage.getItem('productivityApp_v34_final_safe');
    const now = new Date();
    const thisMonday = getMonday(now);
    const tutorialSeen = localStorage.getItem('productivityApp_tutorial_seen');
    if (!tutorialSeen) setShowTutorial(true);

    if (savedData) {
      const parsed = JSON.parse(savedData);
      const lastMonday = parsed.currentWeekStart || thisMonday;

      if (thisMonday > lastMonday) {
        const result = processWeekEnd(parsed.activities || [], parsed.streaks || { work: 0, hobby: 0 }, parsed.streakFreeze || 0, lastMonday, parsed.coins || 0);
        setActivities((parsed.activities || []).map(a => ({ ...a, completed: Array(7).fill(false) })));
        setStreaks(result.newStreaks);
        setHistory([result.weekRecord, ...(parsed.history || [])]);
        setExtraTasks(parsed.extraTasks || []);
        setSetupDone(parsed.setupDone || false);
        setCurrentWeekStart(thisMonday);
        setCoins(result.newTotalCoins);
        setInventory(parsed.inventory || ['mascot_ghost', 'theme_default', 'quote_default']);
        setActiveTheme(parsed.activeTheme || 'default');
        setActiveMascot(parsed.activeMascot || 'mascot_ghost');
        setActiveQuote(parsed.activeQuote || 'quote_default');
        setStreakFreeze(result.availableFreezes);
        setXp(parsed.xp || 0);
        setLevel(parsed.level || 1);
        alert(`📅 Nova Semana!\n💰 +${result.earnedCoins} moedas!`);
      } else {
        setActivities(parsed.activities || []);
        setStreaks(parsed.streaks || { work: 0, hobby: 0 });
        setHistory(parsed.history || []);
        setExtraTasks(parsed.extraTasks || []);
        setSetupDone(parsed.setupDone || false);
        setCurrentWeekStart(lastMonday);
        setCoins(parsed.coins || 0);
        setInventory(parsed.inventory || ['mascot_ghost', 'theme_default', 'quote_default']);
        setActiveTheme(parsed.activeTheme || 'default');
        setActiveMascot(parsed.activeMascot || 'mascot_ghost');
        setActiveQuote(parsed.activeQuote || 'quote_default');
        setStreakFreeze(parsed.streakFreeze || 0);
        setXp(parsed.xp || 0);
        setLevel(parsed.level || 1);
      }
    } else setCurrentWeekStart(thisMonday);
  }, []);

  useEffect(() => {
    if (currentWeekStart) {
      localStorage.setItem('productivityApp_v34_final_safe', JSON.stringify({ 
        activities, streaks, history, setupDone, currentWeekStart, extraTasks,
        coins, inventory, activeTheme, activeMascot, activeQuote, streakFreeze, xp, level
      }));
    }
  }, [activities, streaks, history, setupDone, currentWeekStart, extraTasks, coins, inventory, activeTheme, activeMascot, activeQuote, streakFreeze, xp, level]);

  const getThemeStyles = () => {
    switch (activeTheme) {
      case 'dark': return { bg: 'bg-slate-900', text: 'text-slate-100', card: 'bg-slate-800 border-slate-700', cardText: 'text-slate-200', subText: 'text-slate-400', accentWork: 'text-red-400', accentHobby: 'text-blue-400', button: 'bg-slate-700 text-white hover:bg-slate-600', tableHeader: 'bg-slate-800 text-slate-400', tableRowHover: 'hover:bg-slate-700' };
      case 'forest': return { bg: 'bg-[#f1f8e9]', text: 'text-green-900', card: 'bg-white border-green-200', cardText: 'text-green-800', subText: 'text-green-600', accentWork: 'text-orange-600', accentHobby: 'text-green-700', button: 'bg-green-700 text-white hover:bg-green-800', tableHeader: 'bg-green-100 text-green-800', tableRowHover: 'hover:bg-green-50' };
      default: return { bg: 'bg-slate-100', text: 'text-slate-800', card: 'bg-white border-slate-200', cardText: 'text-slate-700', subText: 'text-slate-500', accentWork: 'text-red-600', accentHobby: 'text-blue-600', button: 'bg-slate-800 text-white hover:bg-slate-700', tableHeader: 'bg-slate-50 text-slate-500', tableRowHover: 'hover:bg-slate-50' };
    }
  };
  const theme = getThemeStyles();

  const handleAddActivity = () => {
    if (!newActivityName.trim()) return;
    setActivities([...activities, { id: Date.now(), name: newActivityName, category: newActivityCategory, weight: useCustomWeight ? parseInt(newActivityWeight) : 2, isCustomWeight: useCustomWeight, completed: Array(7).fill(false) }]);
    setNewActivityName('');
  };
  const removeActivity = (id) => setActivities(activities.filter(a => a.id !== id));
  const saveEdit = (id) => { if (!editActivityName.trim()) return; setActivities(activities.map(act => act.id === id ? { ...act, name: editActivityName } : act)); setEditingActivityId(null); setEditActivityName(''); };
  const toggleDay = (activityId, dayIndex) => { if (!debugUnlockWeek && dayIndex > todayIndex) return; const activity = activities.find(a => a.id === activityId); const isTurningOn = !activity.completed[dayIndex]; setActivities(activities.map(act => act.id === activityId ? { ...act, completed: act.completed.map((c, i) => i === dayIndex ? !c : c) } : act)); handleXpGain(isTurningOn ? 15 : -15); };
  const handleAddExtraTask = () => { if (!newExtraName.trim()) return; setExtraTasks([...extraTasks, { id: Date.now(), name: newExtraName, time: newExtraTime, location: newExtraLocation, completed: false, createdAt: new Date().toLocaleDateString('pt-PT') }]); setNewExtraName(''); setNewExtraTime(''); setNewExtraLocation(''); setShowExtraDetails(false); };
  const toggleExtraTask = (id) => { const task = extraTasks.find(t => t.id === id); setExtraTasks(extraTasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)); handleXpGain(!task.completed ? 10 : -10); };
  const removeExtraTask = (id) => setExtraTasks(extraTasks.filter(t => t.id !== id));
  const finishSetup = () => { if (activities.length > 0) setSetupDone(true); };
  const buyItem = (item) => { if (coins >= item.price) { setCoins(coins - item.price); if (['themes', 'pets', 'quotes'].includes(item.category)) setInventory([...inventory, item.id]); else if (item.category === 'items' && item.id === 'item_freeze') setStreakFreeze(s => s + 1); } else alert("Moedas insuficientes!"); };
  const equipItem = (itemId, type) => { if (type === 'themes') setActiveTheme(itemId.replace('theme_', '')); else if (type === 'pets') setActiveMascot(itemId); else if (type === 'quotes') setActiveQuote(itemId); };
  const getWeightLabel = (w) => w === 1 ? 'Baixa' : w === 3 ? 'Alta' : 'Média';
  const workScore = calculateScoreRaw(activities, 'work'); const hobbyScore = calculateScoreRaw(activities, 'hobby');
  const weekStartDisplay = currentWeekStart ? new Date(currentWeekStart).toLocaleDateString('pt-PT', { day: 'numeric', month: 'short' }) : '...';
  const handleSimulateWeekEnd = () => { const now = new Date(); const thisMonday = getMonday(now); const result = processWeekEnd(activities, streaks, streakFreeze, thisMonday, coins); setStreaks(result.newStreaks); setStreakFreeze(result.availableFreezes); setCoins(result.newTotalCoins); setHistory([result.weekRecord, ...history]); const resetActivities = activities.map(act => ({ ...act, completed: Array(7).fill(false) })); setActivities(resetActivities); alert(`🔄 Simulação de Fim de Semana Concluída!\n\n💰 Ganhaste ${result.earnedCoins} moedas.`); };
  
  const completeTutorial = () => { localStorage.setItem('productivityApp_tutorial_seen', 'true'); setShowTutorial(false); };

  // --- RENDER ---
  return (
    <div className={`min-h-screen ${theme.bg} transition-colors duration-500 font-sans pb-24 md:pb-24 relative select-none`}>
      
      {showTutorial && <TutorialModal onClose={completeTutorial} />}
      
      {/* ECRÃ DE SETUP */}
      {!setupDone ? (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 pb-20">
            <div className="w-full max-w-lg bg-white p-6 rounded-2xl shadow-xl border border-slate-100">
               <h1 className="text-2xl font-black text-slate-800 mb-2">Vamos Planear!</h1>
               <p className="text-slate-500 text-sm mb-6">Adiciona as tuas tarefas semanais.</p>
               
               <div className="flex flex-col gap-3 mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <input type="text" value={newActivityName} onChange={(e) => setNewActivityName(e.target.value)} placeholder="Nova atividade..." className="w-full p-3 rounded-lg border border-slate-300 text-sm"/>
                  <div className="flex gap-2">
                     <select value={newActivityCategory} onChange={(e) => setNewActivityCategory(e.target.value)} className="flex-1 p-3 rounded-lg border border-slate-300 text-sm bg-white"><option value="work">💼 Trabalho</option><option value="hobby">🎨 Hobby</option></select>
                     <button onClick={handleAddActivity} className="p-3 bg-blue-600 text-white rounded-lg"><Plus/></button>
                  </div>
                  <div className="flex items-center gap-2 pt-2 mt-1 border-t border-slate-200/50">
                     <input type="checkbox" id="useWeightSetup" checked={useCustomWeight} onChange={(e) => setUseCustomWeight(e.target.checked)} className="w-4 h-4 text-blue-600 rounded"/>
                     <label htmlFor="useWeightSetup" className="text-xs text-slate-500 font-medium">Prioridade?</label>
                  </div>
                  {useCustomWeight && <div className="flex gap-2">{[1, 2, 3].map((w) => (<button key={w} onClick={() => setNewActivityWeight(w)} className={`flex-1 py-1 text-xs rounded border ${newActivityWeight === w ? 'bg-blue-100 text-blue-700 border-blue-300' : 'bg-white border-slate-200'}`}>{getWeightLabel(w)}</button>))}</div>}
               </div>

               <div className="space-y-2 mb-6 max-h-[40vh] overflow-y-auto">
                 {activities.map(act => (
                   <div key={act.id} className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100 text-sm">
                     {editingActivityId === act.id ? (
                        <div className="flex gap-2 w-full"><input type="text" value={editActivityName} onChange={(e) => setEditActivityName(e.target.value)} className="flex-1 p-1 border rounded" autoFocus/><button onClick={() => saveEdit(act.id)} className="text-green-600"><Save size={16}/></button></div>
                     ) : (
                        <><span className="font-medium text-slate-700 truncate">{act.name}</span><div className="flex gap-2"><button onClick={() => {setEditingActivityId(act.id); setEditActivityName(act.name);}} className="text-slate-400"><Pencil size={16}/></button><button onClick={() => removeActivity(act.id)} className="text-red-400"><Trash2 size={16}/></button></div></>
                     )}
                   </div>
                 ))}
                 {activities.length === 0 && <p className="text-center text-xs text-slate-400 italic">Sem atividades.</p>}
               </div>
               <button onClick={finishSetup} disabled={activities.length === 0} className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold shadow-lg active:scale-95 transition-transform disabled:opacity-50 disabled:scale-100">Começar Aventura</button>
            </div>
        </div>
      ) : (
        // APP PRINCIPAL
        <div className="max-w-md mx-auto h-full flex flex-col">
           
           <div className="flex-1 p-4 pb-28 overflow-y-auto">
              
              {activeTab === 'weekly' && (
                 <div className="space-y-4 animate-in fade-in zoom-in-95 duration-200">
                    <div className={`${theme.card} p-5 rounded-2xl shadow-sm border-l-4 border-blue-500`}>
                       <div className="flex justify-between items-center mb-4">
                          <h2 className={`text-lg font-black ${theme.cardText}`}>Semana Atual</h2>
                          <button onClick={() => setSetupDone(false)} className="p-2 bg-slate-100 rounded-full text-slate-500"><Settings size={16}/></button>
                       </div>
                       <div className="grid grid-cols-2 gap-4 text-center">
                          <div><div className={`text-[10px] uppercase font-bold tracking-wider ${theme.accentWork}`}>Trabalho</div><div className={`text-2xl font-black ${theme.text}`}>{workScore}%</div></div>
                          <div><div className={`text-[10px] uppercase font-bold tracking-wider ${theme.accentHobby}`}>Hobby</div><div className={`text-2xl font-black ${theme.text}`}>{hobbyScore}%</div></div>
                       </div>
                    </div>
                    <div className="space-y-3">
                       {activities.map(act => (
                          <div key={act.id} className={`${theme.card} p-4 rounded-xl shadow-sm flex flex-col gap-3`}>
                             <div className="flex justify-between items-center">
                                <span className={`font-bold text-sm ${theme.cardText}`}>{act.name}</span>
                                {act.isCustomWeight && <span className="text-[10px] px-2 py-0.5 bg-slate-100 rounded-full text-slate-500">{getWeightLabel(act.weight)}</span>}
                             </div>
                             <div className="flex justify-between gap-1">
                                {days.map((day, i) => {
                                   const isDone = act.completed[i];
                                   const isLocked = !debugUnlockWeek && i > todayIndex;
                                   return (
                                      <button 
                                        key={day} 
                                        disabled={isLocked}
                                        onClick={() => toggleDay(act.id, i)}
                                        className={`flex-1 h-10 rounded-md flex flex-col items-center justify-center transition-all active:scale-90 
                                          ${isLocked ? 'bg-slate-50 opacity-30' : isDone ? 'bg-green-500 text-white shadow-md' : 'bg-slate-100 text-slate-400'}`}
                                      >
                                         <span className="text-[8px] uppercase font-bold mb-0.5">{day[0]}</span>
                                         {isLocked ? <Lock size={10}/> : isDone && <Check size={12} strokeWidth={3}/>}
                                      </button>
                                   )
                                })}
                             </div>
                          </div>
                       ))}
                    </div>
                 </div>
              )}

              {activeTab === 'extra' && (
                 <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-200">
                    <div className={`rounded-2xl shadow-lg p-6 text-center relative border-2 ${pomoMode === 'focus' ? 'bg-red-50 border-red-100' : 'bg-green-50 border-green-100'}`}>
                       <div className="mb-4 flex justify-center"><TomatoIcon size={100} mood={pomoMode}/></div>
                       <div className={`text-5xl font-black font-mono mb-4 ${pomoMode === 'focus' ? 'text-red-600' : 'text-green-600'}`}>{formatTime(pomoTime)}</div>
                       <div className="flex justify-center gap-3">
                          <button onClick={togglePomo} className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg active:scale-90 transition-transform ${isPomoRunning ? 'bg-yellow-500' : (pomoMode === 'focus' ? 'bg-red-500' : 'bg-green-500')}`}>
                             {isPomoRunning ? <Pause fill="currentColor"/> : <Play fill="currentColor"/>}
                          </button>
                          <button onClick={resetPomo} className="w-14 h-14 rounded-full bg-white border border-slate-200 text-slate-400 flex items-center justify-center shadow-sm active:scale-90"><RotateCcw/></button>
                          <button onClick={() => setIsEditingPomo(!isEditingPomo)} className="w-14 h-14 rounded-full bg-white border border-slate-200 text-slate-400 flex items-center justify-center shadow-sm active:scale-90"><Settings/></button>
                       </div>
                       {isEditingPomo && (
                          <div className="mt-4 bg-white/80 p-3 rounded-xl border border-slate-200 flex justify-center gap-4 text-xs">
                             <div className="flex flex-col"><label>Foco</label><input type="number" id="cfg-focus" value={configFocus} onChange={(e)=>setConfigFocus(Number(e.target.value))} className="w-12 p-1 border rounded text-center"/></div>
                             <div className="flex flex-col"><label>Pausa</label><input type="number" id="cfg-break" value="5" class="w-12 p-1 border rounded text-center ml-1"></div>
                             <button onClick={savePomoSettings} className="bg-green-500 text-white px-3 rounded"><Check size={14}/></button>
                          </div>
                       )}
                    </div>

                    <div>
                       <div className="flex gap-2 mb-4">
                          <input type="text" value={newExtraName} onChange={(e) => setNewExtraName(e.target.value)} placeholder="Tarefa rápida..." className="flex-1 p-3 rounded-xl border-none shadow-sm bg-white text-sm"/>
                          <button onClick={handleAddExtraTask} className="bg-slate-800 text-white p-3 rounded-xl shadow-lg active:scale-90"><Plus/></button>
                       </div>
                       <button onClick={() => setShowExtraDetails(!showExtraDetails)} className="text-xs text-blue-500 font-bold mb-3 ml-1">{showExtraDetails ? 'Menos detalhes' : '+ Hora e Local'}</button>
                       {showExtraDetails && (
                          <div className="flex gap-2 mb-4 animate-in fade-in slide-in-from-top-2">
                             <input type="time" value={newExtraTime} onChange={(e)=>setNewExtraTime(e.target.value)} className="bg-white p-2 rounded-lg text-xs border-none shadow-sm"/>
                             <input type="text" value={newExtraLocation} onChange={(e)=>setNewExtraLocation(e.target.value)} placeholder="Local..." className="flex-1 bg-white p-2 rounded-lg text-xs border-none shadow-sm"/>
                          </div>
                       )}

                       <div className="space-y-2">
                          {extraTasks.map(t => (
                             <div key={t.id} className="bg-white p-3 rounded-xl shadow-sm flex items-center gap-3">
                                <button onClick={() => toggleExtraTask(t.id)} className={`w-6 h-6 rounded-md border flex items-center justify-center ${t.completed ? 'bg-green-500 border-green-500 text-white' : 'border-slate-300'}`}><Check size={14}/></button>
                                <div className="flex-1">
                                   <div className={`text-sm font-medium ${t.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>{t.name}</div>
                                   {(t.time || t.location) && <div className="text-[10px] text-slate-400 flex gap-2 mt-0.5">{t.time && <span>🕒 {t.time}</span>} {t.location && <span>📍 {t.location}</span>}</div>}
                                </div>
                                <button onClick={() => removeExtraTask(t.id)} className="text-slate-300"><Trash2 size={16}/></button>
                             </div>
                          ))}
                       </div>
                    </div>
                 </div>
              )}

              {activeTab === 'profile' && (
                 <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-200">
                    <div className={`${theme.card} p-6 rounded-3xl shadow-lg relative overflow-visible mt-8 text-center`}>
                       <div className="absolute -top-12 left-1/2 -translate-x-1/2 z-10"><CharacterAvatar id={activeMascot} size={100} mood="happy"/></div>
                       <div className="absolute -top-16 right-0 bg-white p-2 rounded-xl rounded-bl-none shadow-sm border border-slate-100 max-w-[120px] z-20 animate-in zoom-in duration-300"><p className="text-[10px] text-slate-600 font-bold italic leading-tight">"{getActiveQuoteContent()}"</p></div>
                       <div className="mt-12"><h2 className={`text-xl font-black ${theme.cardText}`}>{LEVEL_TITLES[level-1]}</h2><p className={`text-xs font-bold uppercase tracking-widest ${theme.subText} mb-3`}>Nível {level}</p><div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-1"><div className="h-full bg-blue-500 transition-all duration-1000" style={{width: `${(xp/getXpForNextLevel(level))*100}%`}}></div></div><div className="text-[9px] text-slate-400 text-right">{xp} / {getXpForNextLevel(level)} XP</div></div>
                       <div className="flex justify-center gap-4 mt-6 pt-6 border-t border-slate-100">
                          <button onClick={() => setActivePanel(activePanel === 'pets' ? null : 'pets')} className="flex flex-col items-center gap-1"><div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center"><Cat size={18}/></div><span className="text-[9px] font-bold text-slate-400">Pets</span></button>
                          <button onClick={() => setActivePanel(activePanel === 'themes' ? null : 'themes')} className="flex flex-col items-center gap-1"><div className="w-10 h-10 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center"><Palette size={18}/></div><span className="text-[9px] font-bold text-slate-400">Temas</span></button>
                          <button onClick={() => setActivePanel(activePanel === 'quotes' ? null : 'quotes')} className="flex flex-col items-center gap-1"><div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center"><MessageCircle size={18}/></div><span className="text-[9px] font-bold text-slate-400">Falas</span></button>
                          <button onClick={() => setActivePanel(activePanel === 'inventory' ? null : 'inventory')} className="flex flex-col items-center gap-1"><div className="w-10 h-10 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center"><Box size={18}/></div><span className="text-[9px] font-bold text-slate-400">Baú</span></button>
                       </div>
                    </div>

                    {activePanel && (
                       <div className="bg-white p-4 rounded-2xl shadow-xl border border-slate-100 animate-in slide-in-from-top-2">
                          <div className="flex justify-between items-center mb-3"><h3 className="font-bold text-slate-700 text-sm uppercase">{activePanel}</h3><button onClick={() => setActivePanel(null)}><X size={16} className="text-slate-400"/></button></div>
                          <div className="grid grid-cols-3 gap-2">
                             {[...baseItems, ...SHOP_ITEMS.filter(i => inventory.includes(i.id))].filter(i => (activePanel === 'pets' && i.category === 'pets') || (activePanel === 'themes' && i.category === 'themes') || (activePanel === 'quotes' && i.category === 'quotes')).map(item => (
                                <div key={item.id} onClick={() => equipItem(item.id, item.category)} className={`p-2 rounded-lg border-2 cursor-pointer flex flex-col items-center text-center ${((activeMascot === item.id) || (activeTheme === item.id.replace('theme_', '')) || (activeQuote === item.id)) ? 'border-blue-500 bg-blue-50' : 'border-slate-100'}`}>
                                   <div className="scale-75">{item.icon}</div>
                                </div>
                             ))}
                             {activePanel === 'inventory' && (<div className="col-span-3 flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100"><div className="text-xl">❄️</div><div><div className="font-bold text-xs text-slate-700">Congelador</div><div className="text-[10px] text-slate-500">Tens {streakFreeze}</div></div></div>)}
                          </div>
                       </div>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                       <div className={`${theme.card} p-4 rounded-2xl shadow-sm flex flex-col items-center`}><Flame className="text-red-500 fill-red-500 mb-1"/><span className={`text-2xl font-black ${theme.text}`}>{streaks.work}</span><span className="text-[9px] font-bold uppercase text-slate-400">Work Streak</span></div>
                       <div className={`${theme.card} p-4 rounded-2xl shadow-sm flex flex-col items-center`}><Flame className="text-blue-500 fill-blue-500 mb-1"/><span className={`text-2xl font-black ${theme.text}`}>{streaks.hobby}</span><span className="text-[9px] font-bold uppercase text-slate-400">Hobby Streak</span></div>
                    </div>
                 </div>
              )}

              {activeTab === 'shop' && (
                 <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-200">
                    <div className="bg-gradient-to-r from-orange-400 to-red-400 p-6 rounded-2xl shadow-lg text-white text-center relative overflow-hidden">
                       <div className="relative z-10"><h2 className="text-xl font-black uppercase tracking-widest mb-1 flex items-center justify-center gap-2"><Tent/> Loja</h2><div className="inline-flex items-center gap-2 bg-black/20 px-4 py-1 rounded-full backdrop-blur-sm font-mono font-bold"><Coins size={16} className="text-yellow-300"/> {coins}</div></div>
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">{['pets', 'themes', 'quotes', 'items'].map(cat => (<button key={cat} onClick={() => setShopCategory(cat)} className={`px-4 py-2 rounded-full text-xs font-bold capitalize transition-colors ${shopCategory === cat ? 'bg-slate-800 text-white' : 'bg-white text-slate-500 shadow-sm'}`}>{cat}</button>))}</div>
                    <div className="grid grid-cols-2 gap-3">
                       {SHOP_ITEMS.filter(i => i.category === shopCategory).map(item => {
                          const isOwned = inventory.includes(item.id);
                          return (
                             <div key={item.id} className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                                <div className="mb-2 scale-90">{item.icon}</div><div className="font-bold text-xs text-slate-700 mb-1">{item.name}</div><div className="text-[9px] text-slate-400 mb-3 h-6 overflow-hidden">{item.desc}</div>
                                {isOwned && item.category !== 'items' ? <button disabled className="w-full py-1.5 bg-slate-100 text-slate-400 text-[10px] font-bold rounded-lg">Comprado</button> : <button onClick={() => buyItem(item)} className="w-full py-1.5 bg-yellow-400 text-yellow-900 text-[10px] font-bold rounded-lg shadow-sm active:scale-95">{item.price} 💰</button>}
                             </div>
                          )
                       })}
                    </div>
                 </div>
              )}

           </div>

           <div className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-50 pb-safe">
              <button onClick={() => setActiveTab('weekly')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'weekly' ? 'text-blue-600' : 'text-slate-400'}`}><LayoutGrid size={24}/></button>
              <button onClick={() => setActiveTab('extra')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'extra' ? 'text-blue-600' : 'text-slate-400'}`}><Timer size={24}/></button>
              <div className="relative -top-6"><button onClick={() => setActiveTab('profile')} className="w-14 h-14 bg-slate-900 rounded-full flex items-center justify-center text-white shadow-lg shadow-slate-900/30 active:scale-90 transition-transform border-4 border-slate-100"><User size={24}/></button></div>
              <button onClick={() => setActiveTab('shop')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'shop' ? 'text-blue-600' : 'text-slate-400'}`}><ShoppingBag size={24}/></button>
              <button onClick={() => {localStorage.removeItem('productivityApp_tutorial_seen'); setShowTutorial(true);}} className="flex flex-col items-center gap-1 text-slate-300"><HelpCircle size={24}/></button>
           </div>
        </div>
      )}
    </div>
  );
}