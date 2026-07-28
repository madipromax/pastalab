import React, { useState, useEffect, useMemo, useRef, createContext, useContext } from "react";
import {
  Search, MapPin, Star, ShieldCheck, TrendingUp, TrendingDown, Heart, GitCompare, MessageCircle,
  Send, X, Check, ChevronDown, ChevronRight, ChevronLeft, ChevronUp, Filter, LayoutGrid, List,
  SlidersHorizontal, Users, Eye, BadgeCheck, Clock, Calendar as CalendarIcon, DollarSign, Building2,
  Instagram, Youtube, Facebook, ArrowRight, ArrowLeft, Sparkles, Award, FileText, Download, Share2,
  Plus, Trash2, Pencil, Bell, Settings, LogOut, Home as HomeIcon, Compass, Briefcase, Layers, Inbox,
  History, Archive, ShieldAlert, BarChart3, UserCog, Building, CreditCard, Megaphone, Globe,
  MoreHorizontal, AlertCircle, Info, ThumbsUp, Camera, Paperclip, Smile, Zap, Lock, RefreshCw, Copy,
  ExternalLink, Music2, PlaySquare, Pin, Ban, Flag, Rocket, Percent, Wallet, LineChart as LineChartIcon,
  UserCheck, PackageCheck, CalendarClock, CalendarCheck, CalendarX, CalendarOff, Quote, ChevronsUpDown,
  Image as ImageIcon, Video, MapPinned, ListFilter, GripVertical, FolderPlus, Folder, FileSpreadsheet,
  ShieldQuestion, Gauge, Crown, Gem, Timer, Repeat, ClipboardCheck, ClipboardList
} from "lucide-react";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip as RTooltip, ResponsiveContainer, Legend
} from "recharts";
 
/* =========================================================================================
   INFLUENCE HUB — design tokens
   Ink (deep navy) / Paper (warm neutral white) background system.
   Signal teal = verification & trust. Flare orange = action/CTA. Gold = rating/premium.
   Display face: Space Grotesk. Body: Inter. Data/stat face: JetBrains Mono.
   Signature element: the Trust Dial — a radial gauge used everywhere trust is shown.
   ========================================================================================= */
 
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');
    :root{
      --ink:#10162B; --ink2:#1B2340; --ink-muted:#5B6178;
      --paper:#FAFAF9; --paper2:#F2F2EE; --line:#E4E4DF;
      --signal:#12B7A6; --signal-dark:#0C8F82; --signal-soft:#E4F7F4;
      --flare:#FF5A36; --flare-dark:#E14320; --flare-soft:#FFEAE3;
      --gold:#F5B301; --gold-soft:#FEF3D6;
      --rose:#E24C6B; --rose-soft:#FBE7EC;
    }
    .ih{ font-family:'Inter',ui-sans-serif,system-ui,sans-serif; background:var(--paper); color:var(--ink); }
    .f-display{ font-family:'Space Grotesk',ui-sans-serif,sans-serif; letter-spacing:-0.02em; }
    .f-mono{ font-family:'JetBrains Mono',ui-monospace,monospace; letter-spacing:-0.01em; }
    .bg-ink{ background:var(--ink); } .text-ink{ color:var(--ink); } .text-ink-muted{ color:var(--ink-muted); }
    .bg-paper2{ background:var(--paper2); } .border-line{ border-color:var(--line); }
    .bg-signal{ background:var(--signal); } .text-signal{ color:var(--signal); } .bg-signal-soft{ background:var(--signal-soft); } .text-signal-dark{ color:var(--signal-dark); }
    .bg-flare{ background:var(--flare); } .text-flare{ color:var(--flare); } .bg-flare-soft{ background:var(--flare-soft); }
    .bg-gold{ background:var(--gold); } .text-gold{ color:#946200; } .bg-gold-soft{ background:var(--gold-soft); }
    .bg-rose-soft{ background:var(--rose-soft); } .text-rose{ color:var(--rose); }
    .btn-flare{ background:var(--flare); color:#fff; } .btn-flare:hover{ background:var(--flare-dark); }
    .btn-ink{ background:var(--ink); color:#fff; } .btn-ink:hover{ background:var(--ink2); }
    .ring-focus:focus-visible{ outline:2px solid var(--signal); outline-offset:2px; }
    .signal-underline{ background-image:linear-gradient(90deg,var(--flare),var(--gold)); }
    ::-webkit-scrollbar{ width:8px; height:8px; } ::-webkit-scrollbar-thumb{ background:#D8D8D2; border-radius:8px; }
    @keyframes fadeUp{ from{ opacity:0; transform:translateY(8px);} to{ opacity:1; transform:translateY(0);} }
    .anim-in{ animation:fadeUp .35s ease both; }
    @keyframes toastIn{ from{ opacity:0; transform:translateY(-8px) scale(.97);} to{ opacity:1; transform:translateY(0) scale(1);} }
    .toast-in{ animation:toastIn .25s ease both; }
    .skeleton{ background:linear-gradient(90deg,#EEEEE9 25%,#F5F5F1 37%,#EEEEE9 63%); background-size:400% 100%; animation:sk 1.4s ease infinite; }
    @keyframes sk{ 0%{background-position:100% 0} 100%{background-position:0 0} }
    .card-hover{ transition:transform .18s ease, box-shadow .18s ease, border-color .18s ease; }
    .card-hover:hover{ transform:translateY(-3px); box-shadow:0 12px 28px -12px rgba(16,22,43,0.18); border-color:#D8D8D2; }
    @media (prefers-reduced-motion: reduce){ .anim-in,.toast-in,.card-hover{ animation:none !important; transition:none !important; } }
  `}</style>
);
 
const cn = (...a) => a.filter(Boolean).join(" ");
 
/* ---------------------------- helpers ---------------------------- */
function mulberry32(seed){ return function(){ seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed>>>15, 1 | seed); t = t + Math.imul(t ^ t>>>7, 61 | t) ^ t; return ((t ^ t>>>14) >>> 0) / 4294967296; }; }
const rng = mulberry32(1337);
const pick = (arr) => arr[Math.floor(rng()*arr.length)];
const pickN = (arr, n) => { const c=[...arr]; const out=[]; for(let i=0;i<n && c.length;i++){ out.push(c.splice(Math.floor(rng()*c.length),1)[0]); } return out; };
const rnd = (min,max) => Math.round(min + rng()*(max-min));
const rndf = (min,max,d=1) => +(min + rng()*(max-min)).toFixed(d);
 
function formatNumber(n){
  if(n>=1000000) return (n/1000000).toFixed(n%1000000===0?0:1)+"M";
  if(n>=1000) return (n/1000).toFixed(n%1000===0?0:1)+"K";
  return String(n);
}
function formatPrice(n){ return n.toLocaleString("ru-RU").replace(/,/g," ")+" ₸"; }
function trustTier(score){
  if(score>=90) return { label:"Высокий уровень доверия", color:"var(--signal)", bg:"var(--signal-soft)" };
  if(score>=75) return { label:"Надёжный профиль", color:"#0C8F82", bg:"var(--signal-soft)" };
  if(score>=60) return { label:"Средний уровень", color:"#946200", bg:"var(--gold-soft)" };
  return { label:"Требуется доп. проверка", color:"var(--rose)", bg:"var(--rose-soft)" };
}
function initials(name){ return name.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase(); }
const AVATAR_PALETTE = ["#12B7A6","#FF5A36","#F5B301","#5B6178","#E24C6B","#0C8F82","#946200","#1B2340"];
function colorFor(seedStr){ let h=0; for(let i=0;i<seedStr.length;i++) h = (h*31+seedStr.charCodeAt(i))|0; return AVATAR_PALETTE[Math.abs(h)%AVATAR_PALETTE.length]; }
 
/* ---------------------------- static reference data ---------------------------- */
const CITIES = ["Астана","Алматы","Шымкент","Караганда","Актобе"];
const CATEGORIES = ["Food","Lifestyle","Beauty","Fashion","Travel","Family","Kids","Auto","Business","Finance","Tech","Gaming","Music","Sport","Education","Medicine","Humor","Animals","Luxury","Restaurants","Coffee","Fitness","Interior","Real Estate"];
const CATEGORY_RU = { Food:"Еда",Lifestyle:"Лайфстайл",Beauty:"Красота",Fashion:"Мода",Travel:"Путешествия",Family:"Семья",Kids:"Дети",Auto:"Авто",Business:"Бизнес",Finance:"Финансы",Tech:"Технологии",Gaming:"Игры",Music:"Музыка",Sport:"Спорт",Education:"Образование",Medicine:"Медицина",Humor:"Юмор",Animals:"Животные",Luxury:"Люкс",Restaurants:"Рестораны",Coffee:"Кофе",Fitness:"Фитнес",Interior:"Интерьер","Real Estate":"Недвижимость" };
const SOCIALS = ["Instagram","TikTok","Threads","YouTube","Telegram","Facebook"];
function SocialIcon({ name, ...rest }){
  const map = { Instagram, TikTok:Music2, Threads:Sparkles, YouTube:Youtube, Telegram:Send, Facebook };
  const Cmp = map[name] || Globe;
  return <Cmp {...rest} />;
}
const SOCIAL_COLOR = { Instagram:"#D6249B", TikTok:"#10162B", Threads:"#5B6178", YouTube:"#FF0000", Telegram:"#26A5E4", Facebook:"#1877F2" };
const FORMATS = ["Stories","Reels","Пост","TikTok","YouTube","UGC","Амбассадорство","Открытие заведения","Интервью","Рекламная интеграция","Съёмка","Бартер","Денежная оплата","Смешанный вариант"];
const DOCUMENTS = ["Есть ИП","Есть ТОО","Работает по договору","Выставляет счёт","Акт выполненных работ"];
const RESTRICTIONS = ["Без алкоголя","Без кальяна","Без казино","Без ставок","Без криптовалюты","Без контента 18+","Без мата","Халяль","Семейный контент","Детский контент"];
const BADGES_POOL = ["Проверенный профиль","Быстро отвечает","Высокий Trust Score","Топ в городе","Выбор ресторанов","Работает по договору","Доступен по бартеру"];
const PROFILE_TYPES = ["Мужчина","Женщина","Семья","Пара","Команда","UGC-креатор"];
 
const FEMALE_FIRST = ["Айгерим","Динара","Сабина","Молдир","Асель","Жанна","Камила","Аружан","Дана","Гульнара","Мадина","Аяулым"];
const MALE_FIRST = ["Ерлан","Санжар","Тимур","Нурлан","Бекзат","Алишер","Дамир","Рустам","Ануар","Ержан"];
const LAST_F = ["Ахметова","Нурланова","Смагулова","Сагиндикова","Токтарова","Байжанова","Касымова","Оспанова","Жумабекова","Абенова"];
const LAST_M = ["Ахметов","Нурланов","Смагулов","Сагиндиков","Токтаров","Байжанов","Касымов","Оспанов","Жумабеков","Абенов"];
 
const TIERS = {
  nano:  { followersMin:3000,  followersMax:15000,  erMin:5.5, erMax:9.5,  priceMin:15000,  priceMax:45000  },
  micro: { followersMin:15000, followersMax:60000,  erMin:4.0, erMax:7.0,  priceMin:45000,  priceMax:150000 },
  mid:   { followersMin:60000, followersMax:300000, erMin:2.5, erMax:5.0,  priceMin:150000, priceMax:450000 },
  large: { followersMin:300000,followersMax:1500000,erMin:1.2, erMax:3.2,  priceMin:450000, priceMax:1800000 },
};
 
/* Hand-curated persona shells for variety of profile types; stats are derived below */
const PERSONA_SHELLS = [
  { type:"Женщина", cats:["Food","Restaurants","Coffee"], tier:"mid", city:"Астана", age:27 },
  { type:"Мужчина", cats:["Auto","Tech"], tier:"large", city:"Алматы", age:31 },
  { type:"Семья", cats:["Family","Kids","Lifestyle"], tier:"micro", city:"Астана", age:34 },
  { type:"Женщина", cats:["Beauty","Fashion"], tier:"large", city:"Алматы", age:24 },
  { type:"Мужчина", cats:["Sport","Fitness"], tier:"mid", city:"Шымкент", age:26 },
  { type:"UGC-креатор", cats:["Lifestyle","Beauty"], tier:"nano", city:"Астана", age:22 },
  { type:"Пара", cats:["Travel","Lifestyle"], tier:"mid", city:"Алматы", age:29 },
  { type:"Мужчина", cats:["Business","Finance"], tier:"large", city:"Астана", age:36 },
  { type:"Женщина", cats:["Food","Humor"], tier:"micro", city:"Караганда", age:25 },
  { type:"Команда", cats:["Gaming","Tech"], tier:"mid", city:"Алматы", age:23 },
  { type:"Женщина", cats:["Kids","Family","Education"], tier:"nano", city:"Актобе", age:30 },
  { type:"Мужчина", cats:["Auto","Luxury"], tier:"mid", city:"Алматы", age:33 },
  { type:"Женщина", cats:["Interior","Real Estate"], tier:"micro", city:"Астана", age:29 },
  { type:"UGC-креатор", cats:["Beauty","Fashion"], tier:"nano", city:"Шымкент", age:21 },
  { type:"Мужчина", cats:["Humor","Lifestyle"], tier:"large", city:"Астана", age:28 },
  { type:"Женщина", cats:["Travel","Food"], tier:"mid", city:"Алматы", age:26 },
  { type:"Семья", cats:["Family","Restaurants","Kids"], tier:"micro", city:"Караганда", age:32 },
  { type:"Женщина", cats:["Animals","Lifestyle"], tier:"nano", city:"Актобе", age:24 },
  { type:"Мужчина", cats:["Music","Humor"], tier:"micro", city:"Шымкент", age:25 },
  { type:"Женщина", cats:["Fitness","Medicine"], tier:"mid", city:"Астана", age:30 },
  { type:"Мужчина", cats:["Coffee","Food","Business"], tier:"micro", city:"Алматы", age:29 },
  { type:"Женщина", cats:["Luxury","Fashion","Travel"], tier:"large", city:"Астана", age:27 },
];
 
function genBloggers(){
  return PERSONA_SHELLS.map((p, idx) => {
    const isFemaleish = p.type==="Женщина" || p.type==="UGC-креатор" && idx%2===0;
    const first = p.type==="Мужчина" ? pick(MALE_FIRST) : p.type==="Женщина"||p.type==="UGC-креатор" ? pick(FEMALE_FIRST) : (idx%2? pick(FEMALE_FIRST): pick(MALE_FIRST));
    const last = (p.type==="Мужчина") ? pick(LAST_M) : (p.type==="Женщина"||p.type==="UGC-креатор") ? pick(LAST_F) : (idx%2? pick(LAST_F): pick(LAST_M));
    const name = p.type==="Семья" ? `Семья ${last}` : p.type==="Пара" ? `${first} и Айдос` : p.type==="Команда" ? `${last} Team` : `${first} ${last}`;
    const t = TIERS[p.tier];
    const followers = rnd(t.followersMin, t.followersMax);
    const er = rndf(t.erMin, t.erMax, 1);
    const reach = Math.round(followers * rndf(0.18,0.42,2));
    const views = Math.round(reach * rndf(0.85,1.35,2));
    const priceFrom = Math.round(rnd(t.priceMin, t.priceMax)/1000)*1000;
    const rating = rndf(3.9,5.0,1);
    const reviewsCount = rnd(4, 86);
    const verified = rng() > 0.25;
    const trust = Math.min(99, Math.max(38, Math.round((verified?18:0) + rating*14 + rng()*20 + (p.tier==="large"?6:p.tier==="mid"?3:0))));
    const socials = pickN(SOCIALS, rnd(2,4));
    if(!socials.includes("Instagram") && rng()>0.3) socials.push("Instagram");
    const responseHours = rnd(1,36);
    const badges = pickN(BADGES_POOL, rnd(2,4)).filter(b => b!=="Высокий Trust Score" || trust>=85).filter(b=>b!=="Проверенный профиль" || verified);
    const online = rng() > 0.45;
    const available = rng() > 0.2;
    const docs = pickN(DOCUMENTS, rnd(1,4));
    const restrictions = pickN(RESTRICTIONS, rnd(0,3));
    const formats = pickN(FORMATS, rnd(4,8));
    const bartering = formats.includes("Бартер") || rng()>0.6;
    const lastActiveDays = rng()>0.6?0: rng()>0.5?1:rnd(2,20);
    return {
      id: "b"+(idx+1),
      name, handle: "@"+ (last||first).toLowerCase().replace(/[^a-zа-я]/gi,"").slice(0,10) + rnd(1,99),
      type: p.type, city: p.city, age: p.age, categories: p.cats, tier: p.tier,
      bio: bioFor(p),
      followers, er, reach, views, priceFrom, rating, reviewsCount, verified, trust, badges,
      socials, online, available, docs, restrictions, formats, bartering, responseHours, lastActiveDays,
      languages: pickN(["Казахский","Русский","Английский"], rnd(1,3)),
      experience: rnd(1,7),
      travel: rng()>0.5, remote: rng()>0.4,
      color: colorFor(name),
      cpm: rnd(900,4500),
      comments: rnd(20,900), saves: rnd(30,1400), shares: rnd(10,600),
      growth30d: rndf(-1.5,8.5,1),
      updatedDaysAgo: rnd(0,6),
      profileCompletion: rnd(62,100),
    };
  });
}
function bioFor(p){
  const map = {
    Food:"готовит и пробует лучшее в городе", Restaurants:"обзоры ресторанов и кафе", Coffee:"кофейная культура и бариста-разбор",
    Auto:"обзоры авто и тест-драйвы", Tech:"гаджеты, обзоры и технологии", Family:"жизнь семьи и честные обзоры",
    Kids:"товары и лайфхаки для родителей", Lifestyle:"повседневная жизнь и рекомендации", Beauty:"уход, косметика и бьюти-разборы",
    Fashion:"мода и стиль", Sport:"тренировки и спортивный образ жизни", Fitness:"фитнес и здоровое тело",
    Travel:"путешествия по Казахстану и миру", Business:"бизнес и предпринимательство", Finance:"финансы и инвестиции",
    Humor:"юмор и развлекательный контент", Gaming:"игры и киберспорт", Education:"образование и разбор навыков",
    Luxury:"премиальный образ жизни", Interior:"дизайн интерьера", "Real Estate":"недвижимость и обзоры ЖК",
    Animals:"жизнь с животными", Medicine:"здоровье и медицина", Music:"музыка и творчество",
  };
  const main = p.cats.map(c=>map[c]||c.toLowerCase()).slice(0,2).join(", ");
  return `Блогер из г. ${p.city}: ${main}.`;
}
const BLOGGERS = genBloggers();
 
/* ---------------------------- companies, cases, reviews, campaigns, dialogs ---------------------------- */
const COMPANIES = [
  { id:"c1", name:"Coffee Lab", city:"Астана", industry:"Кофейни" },
  { id:"c2", name:"Restoran Almaty Sky", city:"Алматы", industry:"Рестораны" },
  { id:"c3", name:"AutoDrive KZ", city:"Алматы", industry:"Автосалон" },
  { id:"c4", name:"KidsWorld", city:"Караганда", industry:"Детские товары" },
  { id:"c5", name:"FitZone", city:"Астана", industry:"Фитнес-клубы" },
];
 
const CASES = Array.from({length:10}).map((_,i)=>{
  const b = BLOGGERS[(i*3+2)%BLOGGERS.length];
  const co = COMPANIES[i%COMPANIES.length];
  return {
    id:"case"+(i+1), bloggerId:b.id, company:co.name,
    date: `${rnd(1,28)}.0${rnd(1,9)}.2026`,
    format: pick(FORMATS.slice(0,7)),
    task: pick(["Увеличить узнаваемость бренда","Анонс открытия","Рост продаж по промокоду","Привлечение трафика на сайт","Формирование доверия к продукту"]),
    result: pick(["Рост заявок на 34%","Продано 120 сертификатов по промокоду","+18 000 переходов по ссылке","Полный аншлаг на открытии","Рост подписчиков бренда на 900"]),
    views: rnd(8000,240000), reach: rnd(6000,190000), clicks: rnd(200,9000), saves: rnd(30,2200),
    comment: pick(["Отличная коммуникация и точное попадание в аудиторию.","Сняли даже лучше, чем в брифе.","Сработали быстро, результат выше ожиданий.","Рекомендуем для запуска новых точек."]),
  };
});
 
const REVIEW_TEXTS = [
  "Всё сделали в срок, контент получился живым и естественным.",
  "Немного затянули публикацию, но результат хороший.",
  "Отличная коммуникация, всегда на связи.",
  "Ролик получился ровно в стиле нашего бренда.",
  "Аудитория оказалась даже более целевой, чем ожидали.",
  "Пришлось согласовывать правки дважды, но итог устроил.",
  "Работать легко, ТЗ выполнено точно.",
  "Рекомендуем для запуска новых заведений.",
];
const REVIEWS = Array.from({length:15}).map((_,i)=>{
  const b = BLOGGERS[(i*5+1)%BLOGGERS.length];
  const co = COMPANIES[(i*2+1)%COMPANIES.length];
  return {
    id:"rev"+(i+1), bloggerId:b.id, company:co.name,
    rating: pick([4,4,5,5,5,3]),
    comment: pick(REVIEW_TEXTS),
    date:`${rnd(1,28)}.0${rnd(1,9)}.2026`,
    format: pick(FORMATS.slice(0,7)),
    reply: i%3===0 ? "Спасибо за отзыв! Всегда рады сотрудничеству 🙌" : null,
    deadlines: rnd(3,5), communication: rnd(3,5), quality: rnd(3,5), brief: rnd(3,5), result: rnd(3,5),
  };
});
 
const CAMPAIGNS = [
  { id:"camp1", title:"Открытие второй кофейни Coffee Lab", city:"Астана", bloggers:6, budget:900000, status:"Завершена", reach:520000 },
  { id:"camp2", title:"Запуск нового меню Almaty Sky", city:"Алматы", bloggers:4, budget:650000, status:"Активна", reach:310000 },
  { id:"camp3", title:"Тест-драйв недели AutoDrive KZ", city:"Алматы", bloggers:3, budget:1200000, status:"Активна", reach:780000 },
  { id:"camp4", title:"Осенняя коллекция KidsWorld", city:"Караганда", bloggers:5, budget:400000, status:"Завершена", reach:210000 },
  { id:"camp5", title:"Открытие FitZone на Туран", city:"Астана", bloggers:7, budget:850000, status:"Планируется", reach:0 },
];
 
const QUICK_REPLIES = ["Добрый день! Спасибо за интерес 🙌","Пришлите, пожалуйста, бриф","Стоимость размещения указана в разделе «Цены»","Готов(а) обсудить детали созвоном","Сроки публикации — 3-5 дней после согласования"];
function genDialogs(){
  return Array.from({length:10}).map((_,i)=>{
    const b = BLOGGERS[(i*7+3)%BLOGGERS.length];
    const co = COMPANIES[i%COMPANIES.length];
    const unread = rng()>0.6 ? rnd(1,4) : 0;
    const msgs = [
      { from:"business", text:"Здравствуйте! Хотим предложить сотрудничество на открытии заведения.", time:"10:0"+rnd(1,9) },
      { from:"blogger", text: pick(QUICK_REPLIES), time:"10:1"+rnd(1,9) },
      { from:"business", text:"Отправляю бриф и желаемые даты.", time:"10:2"+rnd(1,9) },
    ];
    return { id:"d"+(i+1), bloggerId:b.id, company:co.name, pinned:i===0||i===2, lastMsg:msgs[msgs.length-1].text, time:msgs[msgs.length-1].time, unread, messages:msgs };
  });
}
const DIALOGS_SEED = genDialogs();
 
const TARIFFS_BLOGGER = [
  { id:"free", name:"Бесплатный", price:0, features:["Базовый профиль","Приём заявок","1 кейс в портфолио"] },
  { id:"pro", name:"Pro", price:9900, features:["Приоритет в поиске","Расширенная статистика","До 10 кейсов","Бейдж Pro"] },
  { id:"premium", name:"Premium", price:24900, features:["Поднятие анкеты 2 раза в неделю","Выделение карточки цветом","Аналитика просмотров профиля","До 30 кейсов"] },
  { id:"vip", name:"VIP", price:59900, features:["VIP-бейдж","Продвижение на главной","Максимальный приоритет в поиске","Персональные рекомендации"] },
];
const TARIFFS_BUSINESS = [
  { id:"free", name:"Бесплатный", price:0, features:["1 подборка","Базовые фильтры","Сравнение до 3"] },
  { id:"business", name:"Business", price:14900, features:["До 10 подборок","Расширенные фильтры","Сравнение до 10","Экспорт в PDF"] },
  { id:"agency", name:"Agency", price:39900, features:["Командный доступ","Брендированные подборки","Экспорт в Excel","Полная аналитика"] },
  { id:"enterprise", name:"Enterprise", price:99900, features:["Персональный менеджер","Приоритетная поддержка","API-доступ (в будущем)","Индивидуальные условия"] },
];
 
/* =========================================================================================
   APP CONTEXT
   ========================================================================================= */
const AppCtx = createContext(null);
const useApp = () => useContext(AppCtx);
 
/* =========================================================================================
   UI ATOMS
   ========================================================================================= */
function Btn({ children, variant="primary", size="md", className="", icon:Icon, iconRight, onClick, disabled, type="button", full }){
  const base = "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all ring-focus disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98]";
  const sizes = { sm:"text-sm px-3.5 py-1.5", md:"text-sm px-5 py-2.5", lg:"text-base px-6 py-3.5" };
  const variants = {
    primary:"btn-flare shadow-sm shadow-orange-900/10",
    dark:"btn-ink",
    outline:"border border-line bg-white hover:bg-paper2 text-ink",
    ghost:"hover:bg-paper2 text-ink",
    signal:"bg-signal text-white hover:bg-[var(--signal-dark)]",
    subtle:"bg-paper2 hover:bg-line text-ink",
  };
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={cn(base,sizes[size],variants[variant],full&&"w-full",className)}>
      {Icon && <Icon size={size==="lg"?18:16} />}
      {children}
      {iconRight && <iconRight.type size={16} />}
    </button>
  );
}
 
function Badge({ children, tone="slate", className="" }){
  const tones = {
    slate:"bg-paper2 text-ink-muted", signal:"bg-signal-soft text-signal-dark", flare:"bg-flare-soft text-flare",
    gold:"bg-gold-soft text-gold", rose:"bg-rose-soft text-rose", ink:"bg-ink text-white",
  };
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium",tones[tone],className)}>{children}</span>;
}
 
function Chip({ active, children, onClick, className="" }){
  return (
    <button onClick={onClick} className={cn("rounded-full border px-3.5 py-1.5 text-sm transition-colors ring-focus",
      active ? "bg-ink text-white border-ink" : "bg-white text-ink-muted border-line hover:border-ink/40 hover:text-ink", className)}>
      {children}
    </button>
  );
}
 
function Card({ children, className="", hover=true }){
  return <div className={cn("rounded-2xl border border-line bg-white", hover&&"card-hover", className)}>{children}</div>;
}
 
function Modal({ open, onClose, title, children, width="max-w-lg" }){
  if(!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-[2px] anim-in" onClick={onClose} />
      <div className={cn("relative w-full rounded-2xl bg-white shadow-2xl anim-in max-h-[90vh] overflow-y-auto", width)}>
        <div className="sticky top-0 flex items-center justify-between border-b border-line bg-white px-6 py-4 rounded-t-2xl z-10">
          <h3 className="f-display text-lg font-semibold">{title}</h3>
          <button onClick={onClose} className="rounded-full p-1.5 hover:bg-paper2 ring-focus" aria-label="Закрыть"><X size={18} /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
 
function Toaster({ toasts, remove }){
  return (
    <div className="fixed top-4 right-4 z-[200] flex flex-col gap-2 w-[calc(100%-2rem)] max-w-sm">
      {toasts.map(t=>(
        <div key={t.id} className={cn("toast-in flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg bg-white",
          t.type==="error"?"border-rose-200":t.type==="success"?"border-emerald-200":"border-line")}>
          <div className={cn("mt-0.5 rounded-full p-1", t.type==="error"?"bg-rose-soft text-rose":t.type==="success"?"bg-signal-soft text-signal-dark":"bg-paper2 text-ink-muted")}>
            {t.type==="error"?<AlertCircle size={14}/>:t.type==="success"?<Check size={14}/>:<Info size={14}/>}
          </div>
          <p className="text-sm text-ink flex-1">{t.message}</p>
          <button onClick={()=>remove(t.id)} className="text-ink-muted hover:text-ink"><X size={14}/></button>
        </div>
      ))}
    </div>
  );
}
 
function TrustDial({ score, size="md", showLabel=false }){
  const dims = { sm:{ box:40, ring:5, font:"text-[11px]" }, md:{ box:64, ring:6, font:"text-sm" }, lg:{ box:112, ring:9, font:"text-2xl" } };
  const d = dims[size];
  const tier = trustTier(score);
  return (
    <div className="flex items-center gap-3">
      <div className="relative shrink-0" style={{ width:d.box, height:d.box, borderRadius:"50%", background:`conic-gradient(${tier.color} ${score}%, #E7E7E2 ${score}%)` }}>
        <div className="absolute rounded-full bg-white flex items-center justify-center f-mono font-semibold" style={{ inset:d.ring, color:tier.color }}>
          <span className={d.font}>{score}</span>
        </div>
      </div>
      {showLabel && <div><div className="text-xs text-ink-muted">Trust Score</div><div className="text-sm font-medium" style={{color:tier.color}}>{tier.label}</div></div>}
    </div>
  );
}
 
function StarRating({ value, size=14, showValue=true }){
  return (
    <span className="inline-flex items-center gap-1">
      <Star size={size} className="text-gold fill-gold" style={{color:"#F5B301"}} fill="#F5B301" />
      {showValue && <span className="f-mono text-sm font-medium">{value.toFixed(1)}</span>}
    </span>
  );
}
 
function Avatar({ name, color, size=40, className="" }){
  return (
    <div className={cn("flex shrink-0 items-center justify-center rounded-full font-semibold text-white f-display", className)}
      style={{ width:size, height:size, background:`linear-gradient(135deg, ${color}, ${color}CC)`, fontSize:size*0.36 }}>
      {initials(name)}
    </div>
  );
}
 
function MediaPlaceholder({ color="#12B7A6", icon:Icon=ImageIcon, label, className="", ratio="aspect-[4/3]" }){
  return (
    <div className={cn("relative flex items-center justify-center overflow-hidden rounded-xl", ratio, className)}
      style={{ background:`linear-gradient(135deg, ${color}22, ${color}55)` }}>
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage:`radial-gradient(circle at 20% 20%, ${color}66, transparent 40%)` }} />
      <Icon size={28} style={{ color }} className="relative" />
      {label && <span className="absolute bottom-2 left-2 rounded-md bg-white/85 px-2 py-0.5 text-[11px] font-medium text-ink">{label}</span>}
    </div>
  );
}
 
function Tooltip({ text, children }){
  const [show,setShow] = useState(false);
  return (
    <span className="relative inline-flex" onMouseEnter={()=>setShow(true)} onMouseLeave={()=>setShow(false)}>
      {children}
      {show && <span className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1.5 text-xs text-white shadow-lg z-30 anim-in">{text}</span>}
    </span>
  );
}
 
function Skeleton({ className }){ return <div className={cn("skeleton rounded-xl", className)} />; }
 
function EmptyState({ icon:Icon=Inbox, title, subtitle, action }){
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-paper2/50 px-6 py-14 text-center anim-in">
      <div className="mb-4 rounded-full bg-white p-4 shadow-sm"><Icon size={26} className="text-ink-muted" /></div>
      <h4 className="f-display text-base font-semibold">{title}</h4>
      {subtitle && <p className="mt-1.5 max-w-sm text-sm text-ink-muted">{subtitle}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
 
/* =========================================================================================
   NAVIGATION
   ========================================================================================= */
const ROLE_META = {
  guest:   { label:"Гость", icon:Compass, dash:null },
  business:{ label:"Бизнес", icon:Briefcase, dash:"business" },
  blogger: { label:"Блогер", icon:Sparkles, dash:"blogger" },
  admin:   { label:"Администратор", icon:UserCog, dash:"admin" },
};
 
function RoleSwitcher(){
  const { role, setRole, nav, addToast } = useApp();
  const [open,setOpen] = useState(false);
  return (
    <div className="relative">
      <button onClick={()=>setOpen(o=>!o)} className="flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-sm font-medium ring-focus hover:border-ink/30">
        {React.createElement(ROLE_META[role].icon,{size:15})}
        <span className="hidden sm:inline">{ROLE_META[role].label}</span>
        <ChevronDown size={14} className="text-ink-muted"/>
      </button>
      {open && (
        <div className="absolute right-0 z-40 mt-2 w-64 rounded-xl border border-line bg-white p-2 shadow-xl anim-in">
          <div className="px-2 pb-1.5 pt-1 text-xs font-medium uppercase tracking-wide text-ink-muted">Демо-режим ролей</div>
          {Object.entries(ROLE_META).map(([key,meta])=>(
            <button key={key} onClick={()=>{ setRole(key); setOpen(false); addToast(`Вы просматриваете платформу как: ${meta.label}`); nav(meta.dash?`${key}-dashboard`:"home"); }}
              className={cn("flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm hover:bg-paper2", role===key && "bg-paper2 font-medium")}>
              {React.createElement(meta.icon,{size:16, className: role===key?"text-signal":"text-ink-muted"})}
              {meta.label}
              {role===key && <Check size={14} className="ml-auto text-signal"/>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
 
function Nav(){
  const { role, page, nav, favorites, compareList, addToast } = useApp();
  const [mobileOpen,setMobileOpen] = useState(false);
  const links = [
    { key:"home", label:"Главная" },
    { key:"catalog", label:"Каталог блогеров" },
    { key:"pricing", label:"Тарифы" },
  ];
  const dash = ROLE_META[role].dash;
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <button onClick={()=>nav("home")} className="flex items-center gap-2 shrink-0 ring-focus rounded-lg">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink"><Gauge size={17} className="text-white"/></div>
          <span className="f-display text-lg font-semibold tracking-tight">Influence Hub</span>
        </button>
        <nav className="hidden lg:flex items-center gap-1 ml-2">
          {links.map(l=>(
            <button key={l.key} onClick={()=>nav(l.key)} className={cn("rounded-full px-3.5 py-2 text-sm font-medium ring-focus", page===l.key ? "bg-paper2 text-ink" : "text-ink-muted hover:text-ink")}>
              {l.label}
            </button>
          ))}
          {dash && <button onClick={()=>nav(`${role}-dashboard`)} className={cn("rounded-full px-3.5 py-2 text-sm font-medium ring-focus", page.startsWith(role) ? "bg-paper2 text-ink" : "text-ink-muted hover:text-ink")}>Кабинет</button>}
        </nav>
        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <button onClick={()=>nav("catalog")} className="hidden sm:flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm text-ink-muted hover:border-ink/30 ring-focus"><Search size={15}/> Поиск блогеров</button>
          <Tooltip text="Сравнение">
            <button aria-label="Сравнение" onClick={()=>nav("compare")} className="relative rounded-full p-2 hover:bg-paper2 ring-focus">
              <GitCompare size={19}/>
              {compareList.length>0 && <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-flare text-[10px] text-white">{compareList.length}</span>}
            </button>
          </Tooltip>
          <Tooltip text="Избранное">
            <button aria-label="Избранное" onClick={()=>nav("favorites")} className="relative rounded-full p-2 hover:bg-paper2 ring-focus">
              <Heart size={19}/>
              {favorites.length>0 && <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-flare text-[10px] text-white">{favorites.length}</span>}
            </button>
          </Tooltip>
          <Tooltip text="Уведомления">
            <button aria-label="Уведомления" onClick={()=>addToast("Новых уведомлений нет — вы всё просмотрели ✨")} className="rounded-full p-2 hover:bg-paper2 ring-focus"><Bell size={19}/></button>
          </Tooltip>
          <RoleSwitcher/>
          <button onClick={()=>setMobileOpen(o=>!o)} className="lg:hidden rounded-full p-2 hover:bg-paper2 ring-focus"><ListFilter size={19}/></button>
        </div>
      </div>
      {mobileOpen && (
        <div className="lg:hidden border-t border-line px-4 py-3 flex flex-col gap-1 anim-in">
          {links.map(l=><button key={l.key} onClick={()=>{nav(l.key); setMobileOpen(false);}} className="rounded-lg px-3 py-2.5 text-left text-sm font-medium hover:bg-paper2">{l.label}</button>)}
          {dash && <button onClick={()=>{nav(`${role}-dashboard`); setMobileOpen(false);}} className="rounded-lg px-3 py-2.5 text-left text-sm font-medium hover:bg-paper2">Кабинет</button>}
        </div>
      )}
    </header>
  );
}
 
function Footer(){
  const { nav, addToast } = useApp();
  const cols = [
    { title:"Платформа", items:["О платформе","Как это работает","Тарифы","Trust Score"] },
    { title:"Для бизнеса", items:["Найти блогера","Каталог","Сравнение","Кейсы"] },
    { title:"Для блогеров", items:["Добавить профиль","Продвижение анкеты","Тарифы для блогеров"] },
    { title:"Города", items:CITIES },
  ];
  return (
    <footer className="bg-ink text-white mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid grid-cols-2 gap-8 md:grid-cols-5">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-3"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10"><Gauge size={17}/></div><span className="f-display font-semibold">Influence Hub</span></div>
          <p className="text-sm text-white/60 max-w-[220px]">Маркетплейс блогеров Казахстана для бизнеса, которому важен результат.</p>
        </div>
        {cols.map(c=>(
          <div key={c.title}>
            <h5 className="text-sm font-semibold mb-3 text-white/90">{c.title}</h5>
            <ul className="space-y-2">
              {c.items.map(it=><li key={it}><button onClick={()=>addToast("Демо-версия: страница появится в полном релизе")} className="text-sm text-white/55 hover:text-white text-left">{it}</button></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 py-5 px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
        <span>© 2026 Influence Hub. Демо-версия платформы.</span>
        <span>Астана · Алматы · Шымкент · Караганда · Актобе</span>
      </div>
    </footer>
  );
}
 
/* =========================================================================================
   BLOGGER CARD (+ collection picker)
   ========================================================================================= */
function CollectionPicker({ bloggerId }){
  const { collections, setCollections, addToast } = useApp();
  const [open,setOpen] = useState(false);
  const [name,setName] = useState("");
  const toggle = (cid) => {
    setCollections(cs => cs.map(c => c.id===cid ? { ...c, bloggerIds: c.bloggerIds.includes(bloggerId) ? c.bloggerIds.filter(id=>id!==bloggerId) : [...c.bloggerIds,bloggerId] } : c));
  };
  const create = () => {
    if(!name.trim()) return;
    const id = "col"+Date.now();
    setCollections(cs=>[...cs, { id, name:name.trim(), description:"", bloggerIds:[bloggerId], comments:{}, archived:false }]);
    setName(""); addToast("Подборка создана и блогер добавлен");
    setOpen(false);
  };
  return (
    <span className="relative">
      <Tooltip text="В подборку">
        <button aria-label="Добавить в подборку" onClick={(e)=>{ e.stopPropagation(); setOpen(o=>!o); }} className="rounded-full bg-white/90 p-2 shadow-sm hover:bg-white ring-focus"><FolderPlus size={15}/></button>
      </Tooltip>
      {open && (
        <div onClick={e=>e.stopPropagation()} className="absolute right-0 z-40 mt-2 w-64 rounded-xl border border-line bg-white p-2 shadow-xl anim-in">
          <div className="max-h-40 overflow-y-auto space-y-0.5">
            {collections.filter(c=>!c.archived).map(c=>(
              <label key={c.id} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-paper2 cursor-pointer">
                <input type="checkbox" checked={c.bloggerIds.includes(bloggerId)} onChange={()=>toggle(c.id)} className="accent-[#12B7A6]" />
                {c.name}
              </label>
            ))}
          </div>
          <div className="mt-2 flex gap-1.5 border-t border-line pt-2">
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="Новая подборка" className="min-w-0 flex-1 rounded-lg border border-line px-2 py-1.5 text-sm ring-focus" />
            <button aria-label="Создать подборку" onClick={create} className="rounded-lg bg-ink px-2.5 text-white"><Plus size={14}/></button>
          </div>
        </div>
      )}
    </span>
  );
}
 
function BloggerCard({ b, listView=false }){
  const { nav, favorites, toggleFavorite, compareList, toggleCompare, addToast } = useApp();
  const isFav = favorites.includes(b.id);
  const inCompare = compareList.includes(b.id);
  const tier = trustTier(b.trust);
  return (
    <Card className={cn("group overflow-hidden anim-in", listView && "flex flex-col sm:flex-row")}>
      <div className={cn("relative cursor-pointer", listView ? "sm:w-64 shrink-0" : "")} onClick={()=>nav("profile",{ bloggerId:b.id })}>
        <MediaPlaceholder color={b.color} icon={PlaySquare} ratio={listView?"aspect-[4/3] sm:h-full sm:aspect-auto":"aspect-[16/10]"} label="Превью" />
        <div className="absolute left-2.5 top-2.5 flex gap-1.5">
          {b.verified && <Badge tone="signal" className="bg-white/90"><ShieldCheck size={12}/> Проверен</Badge>}
          {b.online && <Badge tone="slate" className="bg-white/90"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/> Онлайн</Badge>}
        </div>
        <div className="absolute right-2.5 top-2.5 flex gap-1.5" onClick={e=>e.stopPropagation()}>
          <Tooltip text="В избранное">
            <button aria-label={isFav ? "Убрать из избранного" : "Добавить в избранное"} onClick={()=>{ toggleFavorite(b.id); addToast(isFav?"Убрано из избранного":"Добавлено в избранное","success"); }} className="rounded-full bg-white/90 p-2 shadow-sm hover:bg-white ring-focus">
              <Heart size={15} className={isFav?"fill-flare text-flare":""}/>
            </button>
          </Tooltip>
          <CollectionPicker bloggerId={b.id} />
          <Tooltip text="Сравнить">
            <button aria-label={inCompare ? "Убрать из сравнения" : "Добавить в сравнение"} onClick={()=>toggleCompare(b.id)} className={cn("rounded-full p-2 shadow-sm ring-focus", inCompare?"bg-ink text-white":"bg-white/90 hover:bg-white")}><GitCompare size={15}/></button>
          </Tooltip>
        </div>
        <div className="absolute -bottom-6 left-3"><Avatar name={b.name} color={b.color} size={48} className="ring-4 ring-white"/></div>
      </div>
      <div className="flex-1 p-4 pt-8">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 cursor-pointer" onClick={()=>nav("profile",{ bloggerId:b.id })}>
            <div className="flex items-center gap-1.5 flex-wrap">
              <h3 className="f-display font-semibold leading-tight hover:underline">{b.name}</h3>
              {b.verified && <BadgeCheck size={15} className="text-signal shrink-0"/>}
            </div>
            <p className="text-sm text-ink-muted">{b.handle} · {b.city} · {b.age} лет</p>
          </div>
          <TrustDial score={b.trust} size="sm"/>
        </div>
        <p className="mt-2 text-sm text-ink-muted line-clamp-2">{b.bio}</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {b.categories.slice(0,3).map(c=><Badge key={c}>{CATEGORY_RU[c]||c}</Badge>)}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {b.socials.slice(0,4).map(s=><span key={s} className="rounded-md p-1.5" style={{ background:`${SOCIAL_COLOR[s]}15` }}><SocialIcon name={s} size={13} style={{ color:SOCIAL_COLOR[s] }}/></span>)}
          {b.badges.slice(0,2).map(bd=><Badge key={bd} tone={bd==="Высокий Trust Score"?"signal":"slate"} className="text-[11px]">{bd}</Badge>)}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-paper2 p-2.5 text-center">
          <div><div className="f-mono text-sm font-semibold">{formatNumber(b.followers)}</div><div className="text-[11px] text-ink-muted">подписчиков</div></div>
          <div><div className="f-mono text-sm font-semibold">{formatNumber(b.reach)}</div><div className="text-[11px] text-ink-muted">охват</div></div>
          <div><div className="f-mono text-sm font-semibold">{b.er}%</div><div className="text-[11px] text-ink-muted">ER</div></div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <div className="text-[11px] text-ink-muted">от</div>
            <div className="f-mono text-base font-semibold">{formatPrice(b.priceFrom)}</div>
          </div>
          <StarRating value={b.rating}/>
          <span className="text-xs text-ink-muted">({b.reviewsCount})</span>
        </div>
        <div className="mt-3.5 flex gap-2">
          <Btn size="sm" variant="outline" className="flex-1" onClick={()=>nav("profile",{ bloggerId:b.id })}>Подробнее</Btn>
          <Btn size="sm" variant="primary" className="flex-1" onClick={()=>nav("apply",{ bloggerId:b.id })}>Предложить</Btn>
        </div>
      </div>
    </Card>
  );
}
 
function CardSkeleton(){
  return (
    <Card hover={false} className="overflow-hidden">
      <Skeleton className="aspect-[16/10] rounded-none"/>
      <div className="p-4 space-y-2.5">
        <Skeleton className="h-4 w-2/3"/><Skeleton className="h-3 w-1/2"/>
        <Skeleton className="h-16 w-full"/><Skeleton className="h-8 w-full"/>
      </div>
    </Card>
  );
}
 
/* =========================================================================================
   HOME PAGE
   ========================================================================================= */
const POPULAR_QUERIES = ["Food-блогеры в Астане","TikTok от 100 000 просмотров","Блогеры для открытия ресторана","Семейные блогеры","UGC-креаторы","Работающие по бартеру"];
const QUICK_FILTER_CATS = ["Food","Beauty","Family","Auto","Fitness","Travel","Restaurants"];
 
function SectionHeading({ eyebrow, title, action }){
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-flare">{eyebrow}</div>}
        <h2 className="f-display text-2xl font-semibold sm:text-3xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}
 
function Home(){
  const { nav, addToast } = useApp();
  const [query,setQuery] = useState("");
  const [loaded,setLoaded] = useState(false);
  useEffect(()=>{ const t=setTimeout(()=>setLoaded(true), 550); return ()=>clearTimeout(t); },[]);
 
  const popular = useMemo(()=>[...BLOGGERS].sort((a,b)=> (b.rating*b.reviewsCount) - (a.rating*a.reviewsCount)).slice(0,4),[]);
  const recommended = useMemo(()=>[...BLOGGERS].filter(b=>b.trust>=85).sort((a,b)=>b.trust-a.trust).slice(0,4),[]);
  const fresh = useMemo(()=>BLOGGERS.slice(-4),[]);
 
  const search = () => { nav("catalog", { presetQuery: query }); };
 
  return (
    <div className="anim-in">
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 opacity-[0.15]" style={{ backgroundImage:"radial-gradient(circle at 15% 20%, #12B7A6 0%, transparent 32%), radial-gradient(circle at 85% 75%, #FF5A36 0%, transparent 32%)" }}/>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80">
              <Gauge size={13} className="text-signal"/> Маркетплейс блогеров Казахстана
            </div>
            <h1 className="f-display text-3xl font-semibold leading-[1.1] sm:text-4xl lg:text-[2.75rem]">
              Найдите блогера, который <span className="text-signal">действительно</span> подходит вашему бизнесу
            </h1>
            <p className="mt-4 max-w-lg text-white/65">
              Статистика, цены, кейсы, отзывы и Trust Score — всё для быстрого и уверенного решения о сотрудничестве, без переписок вслепую.
            </p>
            <div className="mt-7 rounded-2xl bg-white p-2 shadow-2xl">
              <div className="flex items-center gap-2 rounded-xl border border-line px-3 py-2.5">
                <Search size={18} className="text-ink-muted shrink-0"/>
                <input value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>e.key==="Enter"&&search()}
                  placeholder="Например: food-блогер в Астане с TikTok от 100K" className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted/70"/>
                <Btn size="sm" onClick={search}>Найти блогера</Btn>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {POPULAR_QUERIES.map(q=>(
                <button key={q} onClick={()=>nav("catalog",{presetQuery:q})} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/75 hover:bg-white/10 hover:text-white transition-colors">{q}</button>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Btn variant="primary" size="lg" icon={Search} onClick={()=>nav("catalog")}>Найти блогера</Btn>
              <Btn variant="outline" size="lg" className="!bg-white/5 !border-white/20 !text-white hover:!bg-white/10" icon={Plus} onClick={()=>{ nav("blogger-dashboard"); }}>Добавить профиль</Btn>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute right-6 top-4 w-72 rotate-2">
              <MiniPreviewCard b={BLOGGERS[3]} />
            </div>
            <div className="absolute right-24 top-40 w-72 -rotate-3">
              <MiniPreviewCard b={BLOGGERS[7]} />
            </div>
            <div className="absolute right-2 top-72 w-72 rotate-1">
              <MiniPreviewCard b={BLOGGERS[0]} />
            </div>
          </div>
        </div>
      </section>
 
      {/* QUICK CATEGORY FILTERS */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-wrap gap-2">
          {QUICK_FILTER_CATS.map(c=>(
            <Chip key={c} onClick={()=>nav("catalog",{ presetCategory:c })}>{CATEGORY_RU[c]}</Chip>
          ))}
        </div>
      </section>
 
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 space-y-16">
        {/* POPULAR */}
        <section>
          <SectionHeading eyebrow="Топ по спросу" title="Популярные блогеры" action={<Btn variant="ghost" iconRight={<ArrowRight/>} onClick={()=>nav("catalog")}>Смотреть каталог</Btn>} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {!loaded ? Array.from({length:4}).map((_,i)=><CardSkeleton key={i}/>) : popular.map(b=><BloggerCard key={b.id} b={b}/>)}
          </div>
        </section>
 
        {/* RECOMMENDED */}
        <section>
          <SectionHeading eyebrow="Подобрано под ваш бизнес" title="Рекомендуемые блогеры" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {!loaded ? Array.from({length:4}).map((_,i)=><CardSkeleton key={i}/>) : recommended.map(b=><BloggerCard key={b.id} b={b}/>)}
          </div>
        </section>
 
        {/* NEW */}
        <section>
          <SectionHeading eyebrow="Только что на платформе" title="Новые блогеры" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {!loaded ? Array.from({length:4}).map((_,i)=><CardSkeleton key={i}/>) : fresh.map(b=><BloggerCard key={b.id} b={b}/>)}
          </div>
        </section>
 
        {/* CITIES */}
        <section>
          <SectionHeading title="Популярные города" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {CITIES.map(city=>{
              const count = BLOGGERS.filter(b=>b.city===city).length;
              return (
                <button key={city} onClick={()=>nav("catalog",{ presetCity:city })} className="card-hover rounded-2xl border border-line bg-white p-4 text-left ring-focus">
                  <MapPin size={18} className="text-flare mb-2"/>
                  <div className="f-display font-semibold">{city}</div>
                  <div className="text-xs text-ink-muted">{count} блогеров</div>
                </button>
              );
            })}
          </div>
        </section>
 
        {/* CATEGORIES */}
        <section>
          <SectionHeading title="Категории" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {CATEGORIES.map(c=>(
              <button key={c} onClick={()=>nav("catalog",{ presetCategory:c })} className="card-hover flex items-center justify-between rounded-xl border border-line bg-white px-3.5 py-3 text-sm font-medium ring-focus">
                {CATEGORY_RU[c]} <ChevronRight size={14} className="text-ink-muted"/>
              </button>
            ))}
          </div>
        </section>
 
        {/* CASES */}
        <section>
          <SectionHeading eyebrow="Реальные результаты" title="Кейсы рекламных кампаний" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CASES.slice(0,6).map(cs=><CaseCard key={cs.id} cs={cs}/>)}
          </div>
        </section>
 
        {/* REVIEWS */}
        <section>
          <SectionHeading title="Отзывы компаний" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.slice(0,3).map(r=>{
              const b = BLOGGERS.find(x=>x.id===r.bloggerId);
              return (
                <Card key={r.id} className="p-5">
                  <Quote size={20} className="text-flare mb-2"/>
                  <p className="text-sm text-ink-muted">{r.comment}</p>
                  <div className="mt-4 flex items-center gap-2.5 border-t border-line pt-4">
                    <Avatar name={r.company} color={colorFor(r.company)} size={34}/>
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{r.company}</div>
                      <div className="text-xs text-ink-muted truncate">о блогере {b?.name}</div>
                    </div>
                    <StarRating value={r.rating} showValue={false} size={13}/>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
 
        {/* ADVANTAGES */}
        <section>
          <SectionHeading title="Почему бизнес выбирает Influence Hub" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon:ShieldCheck, title:"Проверенная статистика", text:"Верификация профилей и защита от накрутки метрик." },
              { icon:Gauge, title:"Trust Score", text:"Единая оценка надёжности блогера от 0 до 100." },
              { icon:GitCompare, title:"Сравнение в 1 клик", text:"До 10 блогеров рядом по всем ключевым метрикам." },
              { icon:MessageCircle, title:"Прямой диалог", text:"Заявки и переписка внутри платформы без посредников." },
            ].map(f=>(
              <Card key={f.title} className="p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-signal-soft"><f.icon size={19} className="text-signal-dark"/></div>
                <h4 className="f-display font-semibold">{f.title}</h4>
                <p className="mt-1 text-sm text-ink-muted">{f.text}</p>
              </Card>
            ))}
          </div>
        </section>
 
        {/* TRUST SCORE BLOCK */}
        <section className="rounded-3xl bg-ink px-6 py-10 text-white sm:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-[auto_1fr]">
            <TrustDial score={92} size="lg"/>
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-signal">Что такое Trust Score</div>
              <h3 className="f-display text-2xl font-semibold">Единая метрика доверия для каждого блогера</h3>
              <p className="mt-2 max-w-2xl text-white/65">Формируется на основе завершённых кампаний, повторных клиентов, скорости ответа, пунктуальности публикаций и подтверждённых отзывов.</p>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[["90–100","Высокий уровень доверия","var(--signal)"],["75–89","Надёжный профиль","#5FD6C8"],["60–74","Средний уровень","var(--gold)"],["<60","Нужна доп. проверка","var(--rose)"]].map(([r,l,c])=>(
                  <div key={r} className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <div className="f-mono text-sm font-semibold" style={{color:c}}>{r}</div>
                    <div className="text-xs text-white/60">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
 
        {/* CTA */}
        <section className="grid gap-5 sm:grid-cols-2">
          <Card className="p-7 bg-signal-soft border-0">
            <Briefcase size={22} className="text-signal-dark mb-3"/>
            <h3 className="f-display text-xl font-semibold">Вы бизнес?</h3>
            <p className="mt-1.5 text-sm text-ink-muted">Найдите блогера под задачу за минуты и отправьте заявку прямо на платформе.</p>
            <Btn className="mt-4" onClick={()=>nav("catalog")}>Найти блогера</Btn>
          </Card>
          <Card className="p-7 bg-flare-soft border-0">
            <Sparkles size={22} className="text-flare mb-3"/>
            <h3 className="f-display text-xl font-semibold">Вы блогер?</h3>
            <p className="mt-1.5 text-sm text-ink-muted">Создайте профиль, добавьте статистику и получайте заявки от проверенных компаний.</p>
            <Btn variant="dark" className="mt-4" onClick={()=>nav("blogger-dashboard")}>Добавить профиль</Btn>
          </Card>
        </section>
      </div>
    </div>
  );
}
 
function MiniPreviewCard({ b }){
  return (
    <div className="rounded-2xl bg-white p-3.5 shadow-2xl">
      <div className="flex items-center gap-2.5">
        <Avatar name={b.name} color={b.color} size={40}/>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold text-ink">{b.name}</div>
          <div className="truncate text-xs text-ink-muted">{b.city} · {formatNumber(b.followers)} подписчиков</div>
        </div>
        <TrustDial score={b.trust} size="sm"/>
      </div>
    </div>
  );
}
 
function CaseCard({ cs }){
  const b = BLOGGERS.find(x=>x.id===cs.bloggerId);
  return (
    <Card className="overflow-hidden">
      <MediaPlaceholder color={colorFor(cs.company)} icon={Video} label={cs.format} ratio="aspect-[16/10]"/>
      <div className="p-4">
        <div className="flex items-center gap-2">
          <Avatar name={cs.company} color={colorFor(cs.company)} size={26}/>
          <span className="text-sm font-medium">{cs.company}</span>
          <span className="ml-auto text-xs text-ink-muted">{cs.date}</span>
        </div>
        <p className="mt-2 text-sm text-ink-muted">{cs.task}</p>
        <div className="mt-2 flex items-center gap-1.5 text-sm font-medium text-signal-dark"><TrendingUp size={14}/> {cs.result}</div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
          <div><div className="f-mono font-semibold">{formatNumber(cs.views)}</div>просмотры</div>
          <div><div className="f-mono font-semibold">{formatNumber(cs.reach)}</div>охват</div>
          <div><div className="f-mono font-semibold">{formatNumber(cs.clicks)}</div>переходы</div>
        </div>
        {b && <div className="mt-3 border-t border-line pt-3 text-xs text-ink-muted">Блогер: <span className="font-medium text-ink">{b.name}</span></div>}
      </div>
    </Card>
  );
}
 
/* =========================================================================================
   CATALOG + FILTERS
   ========================================================================================= */
const DEFAULT_FILTERS = {
  q:"", city:"", canTravel:false, remoteOnly:false,
  types:[], ageMin:"", ageMax:"", categories:[], socials:[],
  followersMin:"", followersMax:"", reachMin:"", erMin:"", erMax:"",
  formats:[], documents:[], restrictions:[],
  priceMin:"", priceMax:"", ratingMin:"", lastActive:"",
  onlyVerified:false, onlyAvailable:false, onlyBartering:false,
};
const SORT_OPTIONS = [
  { id:"recommended", label:"Рекомендуемые" }, { id:"rating", label:"Рейтинг" },
  { id:"followers", label:"Подписчики" }, { id:"reach", label:"Средний охват" },
  { id:"price_asc", label:"Стоимость по возрастанию" }, { id:"price_desc", label:"Стоимость по убыванию" },
  { id:"recent", label:"Недавно активные" }, { id:"new", label:"Новые профили" },
];
const LAST_ACTIVE_OPTIONS = [ { id:"today", label:"Сегодня" }, { id:"week", label:"За неделю" }, { id:"month", label:"За месяц" } ];
 
function toggleInArr(arr,val){ return arr.includes(val) ? arr.filter(v=>v!==val) : [...arr,val]; }
 
function FilterGroup({ title, children, defaultOpen=true }){
  const [open,setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-line py-4">
      <button onClick={()=>setOpen(o=>!o)} className="flex w-full items-center justify-between text-sm font-semibold ring-focus">
        {title} <ChevronDown size={15} className={cn("transition-transform text-ink-muted", open&&"rotate-180")}/>
      </button>
      {open && <div className="mt-3 anim-in">{children}</div>}
    </div>
  );
}
function NumInput({ value, onChange, placeholder }){
  return <input type="number" value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className="w-full min-w-0 rounded-lg border border-line px-2.5 py-1.5 text-sm ring-focus"/>;
}
 
function FiltersPanel({ filters, setFilters, onApply }){
  const set = (k,v) => setFilters(f=>({ ...f, [k]:v }));
  return (
    <div className="text-ink">
      <FilterGroup title="География">
        <select value={filters.city} onChange={e=>set("city",e.target.value)} className="w-full rounded-lg border border-line px-2.5 py-2 text-sm ring-focus">
          <option value="">Все города</option>
          {CITIES.map(c=><option key={c} value={c}>{c}</option>)}
        </select>
        <label className="mt-2.5 flex items-center gap-2 text-sm"><input type="checkbox" checked={filters.canTravel} onChange={e=>set("canTravel",e.target.checked)} className="accent-[#12B7A6]"/> Возможен выезд</label>
        <label className="mt-1.5 flex items-center gap-2 text-sm"><input type="checkbox" checked={filters.remoteOnly} onChange={e=>set("remoteOnly",e.target.checked)} className="accent-[#12B7A6]"/> Работает удалённо</label>
      </FilterGroup>
 
      <FilterGroup title="Тип профиля">
        <div className="flex flex-wrap gap-1.5">{PROFILE_TYPES.map(t=><Chip key={t} active={filters.types.includes(t)} onClick={()=>set("types",toggleInArr(filters.types,t))}>{t}</Chip>)}</div>
      </FilterGroup>
 
      <FilterGroup title="Возраст">
        <div className="flex items-center gap-2"><NumInput value={filters.ageMin} onChange={v=>set("ageMin",v)} placeholder="От"/><span className="text-ink-muted">—</span><NumInput value={filters.ageMax} onChange={v=>set("ageMax",v)} placeholder="До"/></div>
      </FilterGroup>
 
      <FilterGroup title="Тематика" defaultOpen={false}>
        <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto pr-1">{CATEGORIES.map(c=><Chip key={c} active={filters.categories.includes(c)} onClick={()=>set("categories",toggleInArr(filters.categories,c))}>{CATEGORY_RU[c]}</Chip>)}</div>
      </FilterGroup>
 
      <FilterGroup title="Социальные сети">
        <div className="flex flex-wrap gap-1.5">{SOCIALS.map(s=><Chip key={s} active={filters.socials.includes(s)} onClick={()=>set("socials",toggleInArr(filters.socials,s))}>{s}</Chip>)}</div>
      </FilterGroup>
 
      <FilterGroup title="Размер аудитории">
        <div className="flex items-center gap-2"><NumInput value={filters.followersMin} onChange={v=>set("followersMin",v)} placeholder="От"/><span className="text-ink-muted">—</span><NumInput value={filters.followersMax} onChange={v=>set("followersMax",v)} placeholder="До"/></div>
      </FilterGroup>
 
      <FilterGroup title="Средний охват" defaultOpen={false}>
        <NumInput value={filters.reachMin} onChange={v=>set("reachMin",v)} placeholder="Минимальный охват (все площадки)"/>
      </FilterGroup>
 
      <FilterGroup title="Эффективность (ER)" defaultOpen={false}>
        <div className="flex items-center gap-2"><NumInput value={filters.erMin} onChange={v=>set("erMin",v)} placeholder="От, %"/><span className="text-ink-muted">—</span><NumInput value={filters.erMax} onChange={v=>set("erMax",v)} placeholder="До, %"/></div>
      </FilterGroup>
 
      <FilterGroup title="Формат сотрудничества" defaultOpen={false}>
        <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto pr-1">{FORMATS.map(f=><Chip key={f} active={filters.formats.includes(f)} onClick={()=>set("formats",toggleInArr(filters.formats,f))}>{f}</Chip>)}</div>
      </FilterGroup>
 
      <FilterGroup title="Документы" defaultOpen={false}>
        <div className="flex flex-wrap gap-1.5">{DOCUMENTS.map(d=><Chip key={d} active={filters.documents.includes(d)} onClick={()=>set("documents",toggleInArr(filters.documents,d))}>{d}</Chip>)}</div>
      </FilterGroup>
 
      <FilterGroup title="Ограничения по контенту" defaultOpen={false}>
        <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto pr-1">{RESTRICTIONS.map(r=><Chip key={r} active={filters.restrictions.includes(r)} onClick={()=>set("restrictions",toggleInArr(filters.restrictions,r))}>{r}</Chip>)}</div>
      </FilterGroup>
 
      <FilterGroup title="Стоимость">
        <div className="flex items-center gap-2"><NumInput value={filters.priceMin} onChange={v=>set("priceMin",v)} placeholder="Мин, ₸"/><span className="text-ink-muted">—</span><NumInput value={filters.priceMax} onChange={v=>set("priceMax",v)} placeholder="Макс, ₸"/></div>
      </FilterGroup>
 
      <FilterGroup title="Рейтинг">
        <select value={filters.ratingMin} onChange={e=>set("ratingMin",e.target.value)} className="w-full rounded-lg border border-line px-2.5 py-2 text-sm ring-focus">
          <option value="">Любой</option><option value="3">от 3.0</option><option value="4">от 4.0</option><option value="4.5">от 4.5</option>
        </select>
      </FilterGroup>
 
      <FilterGroup title="Последняя активность" defaultOpen={false}>
        <div className="flex flex-wrap gap-1.5">{LAST_ACTIVE_OPTIONS.map(o=><Chip key={o.id} active={filters.lastActive===o.id} onClick={()=>set("lastActive", filters.lastActive===o.id?"":o.id)}>{o.label}</Chip>)}</div>
      </FilterGroup>
 
      <div className="py-4 space-y-1.5">
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={filters.onlyVerified} onChange={e=>set("onlyVerified",e.target.checked)} className="accent-[#12B7A6]"/> Только проверенные</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={filters.onlyAvailable} onChange={e=>set("onlyAvailable",e.target.checked)} className="accent-[#12B7A6]"/> Свободен для сотрудничества</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={filters.onlyBartering} onChange={e=>set("onlyBartering",e.target.checked)} className="accent-[#12B7A6]"/> Работает по бартеру</label>
      </div>
      {onApply && <Btn full onClick={onApply}>Показать результаты</Btn>}
    </div>
  );
}
 
function activeFilterTags(filters){
  const tags = [];
  if(filters.q) tags.push({ k:"q", label:`«${filters.q}»` });
  if(filters.city) tags.push({ k:"city", label:filters.city });
  if(filters.canTravel) tags.push({ k:"canTravel", label:"Возможен выезд" });
  if(filters.remoteOnly) tags.push({ k:"remoteOnly", label:"Удалённо" });
  filters.types.forEach(t=>tags.push({ k:"types", v:t, label:t }));
  if(filters.ageMin||filters.ageMax) tags.push({ k:"age", label:`Возраст ${filters.ageMin||"0"}–${filters.ageMax||"99"}` });
  filters.categories.forEach(c=>tags.push({ k:"categories", v:c, label:CATEGORY_RU[c]||c }));
  filters.socials.forEach(s=>tags.push({ k:"socials", v:s, label:s }));
  if(filters.followersMin||filters.followersMax) tags.push({ k:"followers", label:`Подписчики ${filters.followersMin||"0"}–${filters.followersMax||"∞"}` });
  if(filters.reachMin) tags.push({ k:"reachMin", label:`Охват от ${filters.reachMin}` });
  if(filters.erMin||filters.erMax) tags.push({ k:"er", label:`ER ${filters.erMin||"0"}–${filters.erMax||"∞"}%` });
  filters.formats.forEach(f=>tags.push({ k:"formats", v:f, label:f }));
  filters.documents.forEach(d=>tags.push({ k:"documents", v:d, label:d }));
  filters.restrictions.forEach(r=>tags.push({ k:"restrictions", v:r, label:r }));
  if(filters.priceMin||filters.priceMax) tags.push({ k:"price", label:`Цена ${filters.priceMin||"0"}–${filters.priceMax||"∞"}` });
  if(filters.ratingMin) tags.push({ k:"ratingMin", label:`Рейтинг от ${filters.ratingMin}` });
  if(filters.lastActive) tags.push({ k:"lastActive", label:LAST_ACTIVE_OPTIONS.find(o=>o.id===filters.lastActive)?.label });
  if(filters.onlyVerified) tags.push({ k:"onlyVerified", label:"Проверенные" });
  if(filters.onlyAvailable) tags.push({ k:"onlyAvailable", label:"Свободен сейчас" });
  if(filters.onlyBartering) tags.push({ k:"onlyBartering", label:"Бартер" });
  return tags;
}
 
function removeTag(setFilters, tag){
  setFilters(f=>{
    const nf = { ...f };
    if(["types","categories","socials","formats","documents","restrictions"].includes(tag.k)) nf[tag.k] = f[tag.k].filter(v=>v!==tag.v);
    else if(tag.k==="age"){ nf.ageMin=""; nf.ageMax=""; }
    else if(tag.k==="followers"){ nf.followersMin=""; nf.followersMax=""; }
    else if(tag.k==="er"){ nf.erMin=""; nf.erMax=""; }
    else if(tag.k==="price"){ nf.priceMin=""; nf.priceMax=""; }
    else if(tag.k==="reachMin") nf.reachMin="";
    else if(tag.k==="ratingMin") nf.ratingMin="";
    else nf[tag.k] = typeof f[tag.k]==="boolean" ? false : "";
    return nf;
  });
}
 
function filterBloggers(list, filters){
  return list.filter(b=>{
    if(filters.q){
      const q = filters.q.toLowerCase();
      const hay = [b.name,b.handle,b.city,...b.categories,...b.badges,b.bio].join(" ").toLowerCase();
      if(!hay.includes(q)) return false;
    }
    if(filters.city && b.city!==filters.city) return false;
    if(filters.canTravel && !b.travel) return false;
    if(filters.remoteOnly && !b.remote) return false;
    if(filters.types.length && !filters.types.includes(b.type)) return false;
    if(filters.ageMin && b.age < +filters.ageMin) return false;
    if(filters.ageMax && b.age > +filters.ageMax) return false;
    if(filters.categories.length && !filters.categories.some(c=>b.categories.includes(c))) return false;
    if(filters.socials.length && !filters.socials.some(s=>b.socials.includes(s))) return false;
    if(filters.followersMin && b.followers < +filters.followersMin) return false;
    if(filters.followersMax && b.followers > +filters.followersMax) return false;
    if(filters.reachMin && b.reach < +filters.reachMin) return false;
    if(filters.erMin && b.er < +filters.erMin) return false;
    if(filters.erMax && b.er > +filters.erMax) return false;
    if(filters.formats.length && !filters.formats.some(f=>b.formats.includes(f))) return false;
    if(filters.documents.length && !filters.documents.some(d=>b.docs.includes(d))) return false;
    if(filters.restrictions.length && !filters.restrictions.some(r=>b.restrictions.includes(r))) return false;
    if(filters.priceMin && b.priceFrom < +filters.priceMin) return false;
    if(filters.priceMax && b.priceFrom > +filters.priceMax) return false;
    if(filters.ratingMin && b.rating < +filters.ratingMin) return false;
    if(filters.lastActive==="today" && b.lastActiveDays!==0) return false;
    if(filters.lastActive==="week" && b.lastActiveDays>7) return false;
    if(filters.lastActive==="month" && b.lastActiveDays>30) return false;
    if(filters.onlyVerified && !b.verified) return false;
    if(filters.onlyAvailable && !b.available) return false;
    if(filters.onlyBartering && !b.bartering) return false;
    return true;
  });
}
 
function sortBloggers(list, sort){
  const arr = [...list];
  switch(sort){
    case "rating": return arr.sort((a,b)=>b.rating-a.rating);
    case "followers": return arr.sort((a,b)=>b.followers-a.followers);
    case "reach": return arr.sort((a,b)=>b.reach-a.reach);
    case "price_asc": return arr.sort((a,b)=>a.priceFrom-b.priceFrom);
    case "price_desc": return arr.sort((a,b)=>b.priceFrom-a.priceFrom);
    case "recent": return arr.sort((a,b)=>a.lastActiveDays-b.lastActiveDays);
    case "new": return arr.sort((a,b)=> +b.id.slice(1) - +a.id.slice(1));
    default: return arr.sort((a,b)=> (b.trust*b.rating) - (a.trust*a.rating));
  }
}
 
function Catalog({ params }){
  const { nav } = useApp();
  const [filters,setFilters] = useState(DEFAULT_FILTERS);
  const [sort,setSort] = useState("recommended");
  const [view,setView] = useState("grid");
  const [drawerOpen,setDrawerOpen] = useState(false);
  const [loaded,setLoaded] = useState(false);
 
  useEffect(()=>{
    setLoaded(false);
    const t = setTimeout(()=>setLoaded(true), 450);
    if(params?.presetQuery) setFilters(f=>({...f, q:params.presetQuery}));
    if(params?.presetCategory) setFilters(f=>({...f, categories:[params.presetCategory]}));
    if(params?.presetCity) setFilters(f=>({...f, city:params.presetCity}));
    return ()=>clearTimeout(t);
    // eslint-disable-next-line
  },[params]);
 
  const filtered = useMemo(()=>sortBloggers(filterBloggers(BLOGGERS, filters), sort),[filters,sort]);
  const tags = activeFilterTags(filters);
 
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 anim-in">
      <div className="mb-5">
        <h1 className="f-display text-2xl font-semibold sm:text-3xl">Каталог блогеров</h1>
        <p className="mt-1 text-sm text-ink-muted">Подберите автора по аудитории, тематике, стоимости и Trust Score.</p>
      </div>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 flex-1 min-w-[220px]">
          <Search size={17} className="text-ink-muted"/>
          <input value={filters.q} onChange={e=>setFilters(f=>({...f,q:e.target.value}))} placeholder="Поиск по имени, городу, тематике..." className="w-full bg-transparent text-sm outline-none"/>
        </div>
        <select value={sort} onChange={e=>setSort(e.target.value)} className="rounded-xl border border-line bg-white px-3 py-2.5 text-sm ring-focus">
          {SORT_OPTIONS.map(o=><option key={o.id} value={o.id}>{o.label}</option>)}
        </select>
        <div className="flex rounded-xl border border-line bg-white p-1">
          <button aria-label="Карточный вид" onClick={()=>setView("grid")} className={cn("rounded-lg p-1.5",view==="grid"&&"bg-paper2")}><LayoutGrid size={17}/></button>
          <button aria-label="Списочный вид" onClick={()=>setView("list")} className={cn("rounded-lg p-1.5",view==="list"&&"bg-paper2")}><List size={17}/></button>
        </div>
        <Btn variant="outline" icon={SlidersHorizontal} className="lg:hidden" onClick={()=>setDrawerOpen(true)}>Фильтры</Btn>
      </div>
 
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <span className="text-sm text-ink-muted">Найдено: <span className="font-semibold text-ink f-mono">{filtered.length}</span></span>
        {tags.map((t,i)=>(
          <button key={t.k+t.v+i} onClick={()=>removeTag(setFilters,t)} className="flex items-center gap-1 rounded-full bg-paper2 px-2.5 py-1 text-xs text-ink hover:bg-line">
            {t.label} <X size={11}/>
          </button>
        ))}
        {tags.length>0 && <button onClick={()=>setFilters(DEFAULT_FILTERS)} className="text-xs font-medium text-flare hover:underline">Сбросить всё</button>}
      </div>
 
      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-line bg-white p-4">
            <FiltersPanel filters={filters} setFilters={setFilters} />
          </div>
        </aside>
        <div>
          {!loaded ? (
            <div className={cn("grid gap-5", view==="grid" ? "sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1")}>
              {Array.from({length:6}).map((_,i)=><CardSkeleton key={i}/>)}
            </div>
          ) : filtered.length===0 ? (
            <EmptyState icon={Search} title="Ничего не найдено" subtitle="Попробуйте изменить параметры фильтров или сбросить их, чтобы увидеть больше блогеров."
              action={<Btn variant="outline" onClick={()=>setFilters(DEFAULT_FILTERS)}>Сбросить фильтры</Btn>} />
          ) : (
            <div className={cn("grid gap-5", view==="grid" ? "sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1")}>
              {filtered.map(b=><BloggerCard key={b.id} b={b} listView={view==="list"}/>)}
            </div>
          )}
        </div>
      </div>
 
      {drawerOpen && (
        <div className="fixed inset-0 z-[110] lg:hidden">
          <div className="absolute inset-0 bg-ink/40" onClick={()=>setDrawerOpen(false)}/>
          <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-white p-4 anim-in">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="f-display font-semibold">Фильтры</h3>
              <button onClick={()=>setDrawerOpen(false)}><X size={20}/></button>
            </div>
            <FiltersPanel filters={filters} setFilters={setFilters} onApply={()=>setDrawerOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
 
/* =========================================================================================
   BLOGGER PROFILE
   ========================================================================================= */
function seededRngFromString(str){ let h=0; for(let i=0;i<str.length;i++) h=(h*31+str.charCodeAt(i))|0; return mulberry32(h>>>0); }
const MONTHS = ["Янв","Фев","Мар","Апр","Май","Июн","Июл","Авг"];
 
function useProfileData(b){
  return useMemo(()=>{
    const r = seededRngFromString(b.id+"::stats");
    let base = Math.round(b.followers*0.72);
    const growth = MONTHS.map((m,i)=>{ base = Math.round(base + b.followers*0.035*(0.6+r()*0.8)); if(i===MONTHS.length-1) base=b.followers; return { month:m, подписчики: base }; });
    const views = Array.from({length:10}).map((_,i)=>({ post:`#${i+1}`, просмотры: Math.round(b.views*(0.55+r()*0.9)) }));
    const er = MONTHS.map(m=>({ month:m, ER: +(b.er*(0.75+r()*0.5)).toFixed(1) }));
    const lastPosts = Array.from({length:6}).map((_,i)=>({ post:`Пост ${i+1}`, просмотры: Math.round(b.views*(0.5+r()*1.0)) }));
    const femalePct = Math.round(40+r()*45);
    const gender = [ { name:"Женщины", value:femalePct }, { name:"Мужчины", value:100-femalePct-3 }, { name:"Другое", value:3 } ];
    const ageRaw = [rnd2(r,4,14),rnd2(r,20,34),rnd2(r,20,32),rnd2(r,10,20),rnd2(r,4,12),rnd2(r,2,8)];
    const ageSum = ageRaw.reduce((a,c)=>a+c,0);
    const age = ["13-17","18-24","25-34","35-44","45-54","55+"].map((k,i)=>({ range:k, "%": Math.round(ageRaw[i]/ageSum*100) }));
    const cityPool = pickN2(r,CITIES,3);
    let remain=100; const cities=[];
    cityPool.forEach((c,i)=>{ const v = i===cityPool.length-1? remain : Math.min(remain-5,Math.round(10+r()*30)); cities.push({label:c, pct:v}); remain-=v; });
    cities.push({label:"Другие города", pct:Math.max(0,remain)});
    const interestsPool = ["Еда и рестораны","Мода и красота","Путешествия","Спорт и фитнес","Технологии","Семья и дети","Финансы"];
    const interests = pickN2(r,interestsPool,5).map(i=>({ label:i, pct:Math.round(20+r()*60) })).sort((a,b2)=>b2.pct-a.pct);
    const paymentCapacity = Math.round(35+r()*55);
    const activity = [ { label:"Ночь", "%":Math.round(3+r()*8) }, { label:"Утро", "%":Math.round(15+r()*15) }, { label:"День", "%":Math.round(25+r()*20) }, { label:"Вечер", "%":Math.round(30+r()*25) } ];
    return { growth, views, er, lastPosts, gender, age, cities, interests, paymentCapacity, activity,
      bestPost: Math.max(...views.map(v=>v.просмотры)), worstPost: Math.min(...views.map(v=>v.просмотры)) };
  },[b.id]);
}
function rnd2(r,min,max){ return Math.round(min+r()*(max-min)); }
function pickN2(r,arr,n){ const c=[...arr]; const out=[]; for(let i=0;i<n && c.length;i++){ out.push(c.splice(Math.floor(r()*c.length),1)[0]); } return out; }
 
const SERVICE_LIST = ["Stories","Пакет Stories (3 шт)","Reels","TikTok","Пост","YouTube интеграция","UGC-видео","Амбассадорство (месяц)","Выезд/открытие заведения","Съёмка контента"];
function usePricingTable(b){
  return useMemo(()=>{
    const r = seededRngFromString(b.id+"::pricing");
    return SERVICE_LIST.map(name=>{
      const mult = { "Stories":0.35,"Пакет Stories (3 шт)":0.9,"Reels":1,"TikTok":0.9,"Пост":0.8,"YouTube интеграция":2.6,"UGC-видео":1.4,"Амбассадорство (месяц)":4.2,"Выезд/открытие заведения":2.1,"Съёмка контента":1.3 }[name];
      return {
        name, price: Math.round(b.priceFrom*mult/1000)*1000,
        term: rnd2(r,1,7)+" дн.", edits: rnd2(r,0,2),
        includes: pick2(r,["1 публикация + архив 24ч","Согласование сценария","Финальный монтаж","Упоминание бренда в шапке","Публикация в сторис-хайлайтс"]),
        available: r()>0.15, barter: b.bartering && r()>0.4,
      };
    });
  },[b.id]);
}
function pick2(r,arr){ return arr[Math.floor(r()*arr.length)]; }
 
const CAL_STATUS = { free:{label:"Свободен",color:"var(--signal)",bg:"var(--signal-soft)"}, busy:{label:"Занят",color:"var(--rose)",bg:"var(--rose-soft)"}, vacation:{label:"Отпуск",color:"#946200",bg:"var(--gold-soft)"}, off:{label:"Не принимает рекламу",color:"#5B6178",bg:"#EDEDE8"} };
function useCalendar(b){
  return useMemo(()=>{
    const r = seededRngFromString(b.id+"::calendar");
    const days = Array.from({length:30}).map((_,i)=>{
      const v = r();
      const status = v<0.55?"free": v<0.78?"busy": v<0.9?"vacation":"off";
      return { day:i+1, status };
    });
    return days;
  },[b.id]);
}
 
function TrustPassport({ b }){
  const [open,setOpen] = useState(false);
  const tier = trustTier(b.trust);
  const stats = useMemo(()=>{
    const r = seededRngFromString(b.id+"::passport");
    return {
      completed: rnd2(r,6,120), repeat: rnd2(r,15,72), responseTime: b.responseHours+" ч.",
      punctuality: rnd2(r,78,100), cancels: rnd2(r,0,9), updated: b.updatedDaysAgo===0?"сегодня":`${b.updatedDaysAgo} дн. назад`,
      completion: b.profileCompletion, confirmedReviews: b.reviewsCount, complaints: rnd2(r,0,2), avgResult: rndf2(r,3.8,5.0),
    };
  },[b.id]);
  const rows = [
    ["Завершённые кампании", stats.completed], ["Повторные клиенты", stats.repeat+"%"], ["Среднее время ответа", stats.responseTime],
    ["Пунктуальность публикаций", stats.punctuality+"%"], ["Процент отмен", stats.cancels+"%"], ["Обновление статистики", stats.updated],
    ["Заполненность профиля", stats.completion+"%"], ["Подтверждённые отзывы", stats.confirmedReviews], ["Жалобы", stats.complaints],
    ["Средняя оценка результата", stats.avgResult],
  ];
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="f-display text-lg font-semibold flex items-center gap-2"><ShieldQuestion size={18} className="text-signal-dark"/> Паспорт блогера</h3>
        <button onClick={()=>setOpen(o=>!o)} className="text-xs font-medium text-ink-muted hover:text-ink">{open?"Скрыть":"Что это?"}</button>
      </div>
      <div className="flex items-center gap-4 mb-4">
        <TrustDial score={b.trust} size="lg"/>
        <div>
          <div className="f-mono text-2xl font-semibold" style={{color:tier.color}}>{b.trust}/100</div>
          <div className="text-sm font-medium" style={{color:tier.color}}>{tier.label}</div>
          <div className="mt-1 flex gap-2 text-xs text-ink-muted">
            {b.verified && <span className="flex items-center gap-1"><ShieldCheck size={12} className="text-signal"/> Верифицирован</span>}
            {b.docs.length>0 && <span className="flex items-center gap-1"><FileText size={12}/> Документы есть</span>}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-2">
        {rows.map(([l,v])=>(
          <div key={l} className="rounded-lg bg-paper2 px-3 py-2">
            <div className="text-[11px] text-ink-muted">{l}</div>
            <div className="f-mono text-sm font-semibold">{v}</div>
          </div>
        ))}
      </div>
      {open && (
        <div className="mt-4 space-y-1.5 border-t border-line pt-4 anim-in">
          {[["90–100","Высокий уровень доверия"],["75–89","Надёжный профиль"],["60–74","Средний уровень"],["<60","Требуется дополнительная проверка"]].map(([r,l])=>(
            <div key={r} className="flex items-center justify-between text-xs"><span className="f-mono font-medium">{r}</span><span className="text-ink-muted">{l}</span></div>
          ))}
        </div>
      )}
    </Card>
  );
}
function rndf2(r,min,max){ return +(min+r()*(max-min)).toFixed(1); }
 
const CHART_COLORS = ["#12B7A6","#FF5A36","#F5B301","#5B6178","#0C8F82","#E24C6B"];
 
function BloggerProfile({ params }){
  const { nav, favorites, toggleFavorite, compareList, toggleCompare, addToast, role } = useApp();
  const b = BLOGGERS.find(x=>x.id===params?.bloggerId) || BLOGGERS[0];
  const [tab,setTab] = useState("overview");
  const data = useProfileData(b);
  const pricing = usePricingTable(b);
  const calendar = useCalendar(b);
  const cases = CASES.filter(c=>c.bloggerId===b.id);
  const reviews = REVIEWS.filter(r=>r.bloggerId===b.id);
  const isFav = favorites.includes(b.id);
  const inCompare = compareList.includes(b.id);
 
  const tabs = [ ["overview","Обзор"],["stats","Статистика"],["audience","Аудитория"],["pricing","Цены"],["cases","Кейсы"],["reviews","Отзывы"],["calendar","Календарь"] ];
 
  return (
    <div className="anim-in">
      <div className="relative">
        <MediaPlaceholder color={b.color} icon={Sparkles} ratio="aspect-[21/6]" className="rounded-none" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="relative -mt-12 flex flex-col gap-4 sm:flex-row sm:items-end">
            <Avatar name={b.name} color={b.color} size={96} className="ring-[6px] ring-paper shrink-0" />
            <div className="flex-1 rounded-2xl bg-white/0 pb-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="f-display text-2xl font-semibold">{b.name}</h1>
                {b.verified && <BadgeCheck size={18} className="text-signal"/>}
                {b.online && <Badge tone="signal"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/> Онлайн</Badge>}
                {b.available && <Badge tone="gold">Свободен для сотрудничества</Badge>}
              </div>
              <p className="text-sm text-ink-muted">{b.handle} · <MapPin size={12} className="inline -mt-0.5"/> {b.city} · {b.age} лет · {b.type}</p>
            </div>
            <div className="flex flex-wrap gap-2 pb-1">
              <Tooltip text="Поделиться"><button aria-label="Поделиться профилем" onClick={()=>addToast("Ссылка на профиль скопирована")} className="rounded-full border border-line bg-white p-2.5 hover:bg-paper2 ring-focus"><Share2 size={16}/></button></Tooltip>
              <Tooltip text="В избранное"><button aria-label={isFav ? "Убрать из избранного" : "Добавить в избранное"} onClick={()=>{toggleFavorite(b.id); addToast(isFav?"Убрано из избранного":"Добавлено в избранное","success");}} className="rounded-full border border-line bg-white p-2.5 hover:bg-paper2 ring-focus"><Heart size={16} className={isFav?"fill-flare text-flare":""}/></button></Tooltip>
              <span className="rounded-full border border-line bg-white p-0.5 ring-focus"><CollectionPicker bloggerId={b.id}/></span>
              <Tooltip text="Сравнить"><button aria-label={inCompare ? "Убрать из сравнения" : "Добавить в сравнение"} onClick={()=>toggleCompare(b.id)} className={cn("rounded-full border p-2.5 ring-focus",inCompare?"bg-ink text-white border-ink":"border-line bg-white hover:bg-paper2")}><GitCompare size={16}/></button></Tooltip>
              <Btn variant="outline" icon={MessageCircle} onClick={()=>nav("messages",{ bloggerId:b.id })}>Написать</Btn>
              <Btn icon={Send} onClick={()=>nav("apply",{ bloggerId:b.id })}>Предложить сотрудничество</Btn>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-white p-4">
            <StarRating value={b.rating}/><span className="text-xs text-ink-muted">{b.reviewsCount} отзывов</span>
            <span className="h-4 w-px bg-line"/>
            <TrustDial score={b.trust} size="sm" showLabel/>
            <span className="h-4 w-px bg-line hidden sm:block"/>
            <div className="flex flex-wrap gap-1.5">{b.socials.map(s=><span key={s} className="flex items-center gap-1 rounded-md px-2 py-1 text-xs" style={{background:`${SOCIAL_COLOR[s]}12`,color:SOCIAL_COLOR[s]}}><SocialIcon name={s} size={12}/> {s}</span>)}</div>
            <div className="ml-auto flex flex-wrap gap-1.5">{b.badges.map(bd=><Badge key={bd}>{bd}</Badge>)}</div>
          </div>
        </div>
      </div>
 
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mt-6">
        <div className="flex gap-1 overflow-x-auto border-b border-line mb-6">
          {tabs.map(([id,label])=>(
            <button key={id} onClick={()=>setTab(id)} className={cn("shrink-0 border-b-2 px-4 py-2.5 text-sm font-medium ring-focus",tab===id?"border-flare text-ink":"border-transparent text-ink-muted hover:text-ink")}>{label}</button>
          ))}
        </div>
 
        {tab==="overview" && (
          <div className="grid gap-6 lg:grid-cols-[1fr_320px] anim-in">
            <div className="space-y-5">
              <Card className="p-5">
                <h3 className="f-display font-semibold mb-3">О блогере</h3>
                <p className="text-sm text-ink-muted">{b.bio} Работает уже {b.experience} {declOfNum(b.experience,["год","года","лет"])}, специализируется на форматах: {b.formats.slice(0,4).join(", ")}.</p>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <InfoRow label="Языки" value={b.languages.join(", ")}/>
                  <InfoRow label="Опыт" value={`${b.experience} ${declOfNum(b.experience,["год","года","лет"])}`}/>
                  <InfoRow label="Выезд" value={b.travel?"Возможен":"Недоступен"}/>
                  <InfoRow label="Удалённо" value={b.remote?"Да":"Нет"}/>
                  <InfoRow label="Документы" value={b.docs.length?b.docs.join(", "):"Не указаны"}/>
                  <InfoRow label="Не работает с" value={b.restrictions.length?b.restrictions.slice(0,2).join(", "):"Ограничений нет"}/>
                </div>
              </Card>
              <Card className="p-5">
                <h3 className="f-display font-semibold mb-3">Любимые категории</h3>
                <div className="flex flex-wrap gap-2">{b.categories.map(c=><Badge key={c} tone="signal">{CATEGORY_RU[c]}</Badge>)}</div>
              </Card>
              <Card className="p-5">
                <h3 className="f-display font-semibold mb-3">Динамика подписчиков</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={data.growth}><defs><linearGradient id="gGrowth" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#12B7A6" stopOpacity={0.35}/><stop offset="100%" stopColor="#12B7A6" stopOpacity={0}/></linearGradient></defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EEEEE9"/><XAxis dataKey="month" tick={{fontSize:12}} stroke="#5B6178"/><YAxis tick={{fontSize:12}} stroke="#5B6178" tickFormatter={formatNumber}/>
                    <RTooltip formatter={(v)=>formatNumber(v)}/><Area type="monotone" dataKey="подписчики" stroke="#12B7A6" fill="url(#gGrowth)" strokeWidth={2}/></AreaChart>
                </ResponsiveContainer>
              </Card>
            </div>
            <div className="space-y-5"><TrustPassport b={b}/></div>
          </div>
        )}
 
        {tab==="stats" && (
          <div className="space-y-6 anim-in">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatTile label="Подписчики" value={formatNumber(b.followers)} icon={Users}/>
              <StatTile label="Средний охват" value={formatNumber(b.reach)} icon={Eye}/>
              <StatTile label="Средние просмотры" value={formatNumber(b.views)} icon={PlaySquare}/>
              <StatTile label="ER" value={b.er+"%"} icon={TrendingUp}/>
              <StatTile label="Лучший ролик" value={formatNumber(data.bestPost)} icon={TrendingUp}/>
              <StatTile label="Худший ролик" value={formatNumber(data.worstPost)} icon={TrendingDown}/>
              <StatTile label="Рост за 30 дней" value={(b.growth30d>0?"+":"")+b.growth30d+"%"} icon={LineChartIcon}/>
              <StatTile label="Обновлено" value={b.updatedDaysAgo===0?"сегодня":`${b.updatedDaysAgo} дн. назад`} icon={RefreshCw}/>
              <StatTile label="Комментарии" value={formatNumber(b.comments)} icon={MessageCircle}/>
              <StatTile label="Сохранения" value={formatNumber(b.saves)} icon={Archive}/>
              <StatTile label="Репосты" value={formatNumber(b.shares)} icon={Share2}/>
              <StatTile label="CPM" value={formatPrice(b.cpm)} icon={DollarSign}/>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
              <Card className="p-5"><h4 className="f-display font-semibold mb-3">Динамика просмотров (последние публикации)</h4>
                <ResponsiveContainer width="100%" height={220}><LineChart data={data.views}><CartesianGrid strokeDasharray="3 3" stroke="#EEEEE9"/><XAxis dataKey="post" tick={{fontSize:12}} stroke="#5B6178"/><YAxis tick={{fontSize:12}} stroke="#5B6178" tickFormatter={formatNumber}/><RTooltip formatter={v=>formatNumber(v)}/><Line type="monotone" dataKey="просмотры" stroke="#FF5A36" strokeWidth={2} dot={{r:3}}/></LineChart></ResponsiveContainer>
              </Card>
              <Card className="p-5"><h4 className="f-display font-semibold mb-3">Динамика ER</h4>
                <ResponsiveContainer width="100%" height={220}><LineChart data={data.er}><CartesianGrid strokeDasharray="3 3" stroke="#EEEEE9"/><XAxis dataKey="month" tick={{fontSize:12}} stroke="#5B6178"/><YAxis tick={{fontSize:12}} stroke="#5B6178" unit="%"/><RTooltip/><Line type="monotone" dataKey="ER" stroke="#12B7A6" strokeWidth={2} dot={{r:3}}/></LineChart></ResponsiveContainer>
              </Card>
              <Card className="p-5 lg:col-span-2"><h4 className="f-display font-semibold mb-3">Просмотры последних публикаций</h4>
                <ResponsiveContainer width="100%" height={220}><BarChart data={data.lastPosts}><CartesianGrid strokeDasharray="3 3" stroke="#EEEEE9"/><XAxis dataKey="post" tick={{fontSize:12}} stroke="#5B6178"/><YAxis tick={{fontSize:12}} stroke="#5B6178" tickFormatter={formatNumber}/><RTooltip formatter={v=>formatNumber(v)}/><Bar dataKey="просмотры" fill="#F5B301" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer>
              </Card>
            </div>
          </div>
        )}
 
        {tab==="audience" && (
          <div className="grid gap-5 lg:grid-cols-2 anim-in">
            <Card className="p-5"><h4 className="f-display font-semibold mb-3">Пол аудитории</h4>
              <ResponsiveContainer width="100%" height={220}><PieChart><Pie data={data.gender} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3}>{data.gender.map((e,i)=><Cell key={i} fill={CHART_COLORS[i]}/>)}</Pie><Legend/><RTooltip formatter={v=>v+"%"}/></PieChart></ResponsiveContainer>
            </Card>
            <Card className="p-5"><h4 className="f-display font-semibold mb-3">Возраст аудитории</h4>
              <ResponsiveContainer width="100%" height={220}><BarChart data={data.age}><CartesianGrid strokeDasharray="3 3" stroke="#EEEEE9"/><XAxis dataKey="range" tick={{fontSize:12}} stroke="#5B6178"/><YAxis tick={{fontSize:12}} stroke="#5B6178"/><RTooltip formatter={v=>v+"%"}/><Bar dataKey="%" fill="#12B7A6" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer>
            </Card>
            <Card className="p-5"><h4 className="f-display font-semibold mb-3">Города аудитории</h4>
              <div className="space-y-2.5">{data.cities.map(c=><BarRow key={c.label} label={c.label} pct={c.pct} color="#FF5A36"/>)}</div>
            </Card>
            <Card className="p-5"><h4 className="f-display font-semibold mb-3">Интересы аудитории</h4>
              <div className="space-y-2.5">{data.interests.map(c=><BarRow key={c.label} label={c.label} pct={c.pct} color="#12B7A6"/>)}</div>
            </Card>
            <Card className="p-5"><h4 className="f-display font-semibold mb-3">Платёжеспособность аудитории</h4>
              <div className="flex items-center gap-4"><TrustDial score={data.paymentCapacity} size="lg"/><p className="text-sm text-ink-muted">Оценочный уровень платёжеспособности на основе интересов и географии аудитории.</p></div>
            </Card>
            <Card className="p-5"><h4 className="f-display font-semibold mb-3">Активность по времени суток</h4>
              <ResponsiveContainer width="100%" height={220}><BarChart data={data.activity}><CartesianGrid strokeDasharray="3 3" stroke="#EEEEE9"/><XAxis dataKey="label" tick={{fontSize:12}} stroke="#5B6178"/><YAxis tick={{fontSize:12}} stroke="#5B6178"/><RTooltip formatter={v=>v+"%"}/><Bar dataKey="%" fill="#F5B301" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer>
            </Card>
          </div>
        )}
 
        {tab==="pricing" && (
          <div className="anim-in">
            <Card className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm">
                <thead><tr className="border-b border-line text-left text-xs text-ink-muted">
                  <th className="p-3.5">Услуга</th><th className="p-3.5">Стоимость</th><th className="p-3.5">Срок</th><th className="p-3.5">Правки</th><th className="p-3.5">Что входит</th><th className="p-3.5">Доступность</th><th className="p-3.5">Бартер</th>
                </tr></thead>
                <tbody>
                  {pricing.map(row=>(
                    <tr key={row.name} className="border-b border-line last:border-0 hover:bg-paper2/60">
                      <td className="p-3.5 font-medium">{row.name}</td>
                      <td className="p-3.5 f-mono">{formatPrice(row.price)}</td>
                      <td className="p-3.5 text-ink-muted">{row.term}</td>
                      <td className="p-3.5 text-ink-muted">{row.edits}</td>
                      <td className="p-3.5 text-ink-muted max-w-[200px]">{row.includes}</td>
                      <td className="p-3.5">{row.available?<Badge tone="signal">Доступно</Badge>:<Badge tone="rose">Занято</Badge>}</td>
                      <td className="p-3.5">{row.barter?<Check size={16} className="text-signal"/>:<X size={16} className="text-ink-muted"/>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        )}
 
        {tab==="cases" && (
          <div className="anim-in">
            {cases.length===0 ? <EmptyState icon={Briefcase} title="Пока нет кейсов" subtitle="Блогер ещё не добавил примеры прошлых рекламных кампаний."/> :
            <div className="grid gap-5 sm:grid-cols-2">{cases.map(cs=><CaseCard key={cs.id} cs={cs}/>)}</div>}
          </div>
        )}
 
        {tab==="reviews" && (
          <div className="anim-in space-y-4">
            {reviews.length===0 ? <EmptyState icon={Star} title="Пока нет отзывов" subtitle="Отзывы появятся после подтверждённых сотрудничеств."/> :
            reviews.map(r=>(
              <Card key={r.id} className="p-5">
                <div className="flex items-start gap-3">
                  <Avatar name={r.company} color={colorFor(r.company)} size={36}/>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2"><span className="font-medium">{r.company}</span><StarRating value={r.rating} showValue={false}/><span className="text-xs text-ink-muted ml-auto">{r.date}</span></div>
                    <p className="mt-1 text-sm text-ink-muted">{r.comment}</p>
                    <div className="mt-2"><Badge>{r.format}</Badge></div>
                    {r.reply && <div className="mt-3 rounded-xl bg-paper2 p-3 text-sm"><span className="font-medium">Ответ блогера: </span>{r.reply}</div>}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
 
        {tab==="calendar" && (
          <div className="anim-in">
            <Card className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="f-display font-semibold">Август 2026</h4>
                <div className="flex flex-wrap gap-3 text-xs">{Object.values(CAL_STATUS).map(s=><span key={s.label} className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{background:s.color}}/>{s.label}</span>)}</div>
              </div>
              <div className="grid grid-cols-5 gap-2 sm:grid-cols-7">
                {calendar.map(d=>{ const s=CAL_STATUS[d.status]; return (
                  <div key={d.day} className="rounded-xl border border-line p-2.5 text-center" style={{ background:s.bg }}>
                    <div className="f-mono text-sm font-semibold">{d.day}</div>
                    <div className="text-[10px]" style={{color:s.color}}>{s.label}</div>
                  </div>
                );})}
              </div>
            </Card>
          </div>
        )}
      </div>
      <div className="h-16"/>
    </div>
  );
}
 
function InfoRow({ label, value }){ return <div><div className="text-[11px] text-ink-muted">{label}</div><div className="text-sm font-medium">{value}</div></div>; }
function StatTile({ label, value, icon:Icon }){
  return <Card className="p-4"><div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-paper2"><Icon size={15} className="text-ink-muted"/></div><div className="f-mono text-lg font-semibold">{value}</div><div className="text-xs text-ink-muted">{label}</div></Card>;
}
function BarRow({ label, pct, color }){
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm"><span>{label}</span><span className="f-mono text-ink-muted">{pct}%</span></div>
      <div className="h-2 rounded-full bg-paper2"><div className="h-2 rounded-full" style={{ width:`${pct}%`, background:color }}/></div>
    </div>
  );
}
function declOfNum(n, forms){ n=Math.abs(n)%100; const n1=n%10; if(n>10&&n<20) return forms[2]; if(n1>1&&n1<5) return forms[1]; if(n1===1) return forms[0]; return forms[2]; }
 
/* =========================================================================================
   COMPARE PAGE
   ========================================================================================= */
function Compare(){
  const { compareList, toggleCompare, nav, addToast } = useApp();
  const list = compareList.map(id=>BLOGGERS.find(b=>b.id===id)).filter(Boolean);
  if(list.length===0){
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
        <EmptyState icon={GitCompare} title="Список сравнения пуст" subtitle="Добавьте до 10 блогеров из каталога, чтобы сравнить их по всем ключевым метрикам рядом."
          action={<Btn onClick={()=>nav("catalog")}>Перейти в каталог</Btn>} />
      </div>
    );
  }
  const bestOf = (key, dir="max") => { const vals=list.map(b=>b[key]); return dir==="max"?Math.max(...vals):Math.min(...vals); };
  const rows = [
    { key:"city", label:"Город" }, { key:"categories", label:"Тематика", fmt:v=>v.map(c=>CATEGORY_RU[c]).join(", ") },
    { key:"followers", label:"Подписчики", best:"max", fmt:formatNumber }, { key:"reach", label:"Охват", best:"max", fmt:formatNumber },
    { key:"views", label:"Просмотры", best:"max", fmt:formatNumber }, { key:"er", label:"ER", best:"max", fmt:v=>v+"%" },
    { key:"cpm", label:"CPM", best:"min", fmt:formatPrice }, { key:"priceFrom", label:"Цена", best:"min", fmt:formatPrice },
    { key:"rating", label:"Рейтинг", best:"max", fmt:v=>v.toFixed(1) }, { key:"trust", label:"Trust Score", best:"max", fmt:v=>v },
    { key:"docs", label:"Документы", fmt:v=>v.length?v.join(", "):"—" }, { key:"formats", label:"Формат сотрудничества", fmt:v=>v.slice(0,3).join(", ") },
    { key:"responseHours", label:"Срок ответа", best:"min", fmt:v=>v+" ч." },
    { key:"available", label:"Свободные даты", fmt:v=>v?"Есть":"Нет" },
  ];
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 anim-in">
      <div className="mb-5 flex items-center justify-between">
        <h1 className="f-display text-2xl font-semibold">Сравнение блогеров <span className="text-ink-muted text-base font-normal">({list.length}/10)</span></h1>
        <Btn variant="outline" onClick={()=>{ list.forEach(b=>toggleCompare(b.id)); addToast("Список сравнения очищен"); }}>Очистить всё</Btn>
      </div>
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-sm">
          <thead><tr className="border-b border-line">
            <th className="sticky left-0 bg-white p-3.5 text-left text-xs text-ink-muted">Показатель</th>
            {list.map(b=>(
              <th key={b.id} className="p-3.5 min-w-[170px] text-left align-top">
                <div className="flex items-start gap-2">
                  <Avatar name={b.name} color={b.color} size={32}/>
                  <div className="min-w-0"><div className="truncate text-sm font-semibold cursor-pointer hover:underline" onClick={()=>nav("profile",{bloggerId:b.id})}>{b.name}</div><div className="text-xs text-ink-muted truncate">{b.handle}</div></div>
                  <button onClick={()=>toggleCompare(b.id)} className="ml-auto text-ink-muted hover:text-rose"><X size={14}/></button>
                </div>
              </th>
            ))}
          </tr></thead>
          <tbody>
            {rows.map(r=>{
              const best = r.best ? bestOf(r.key, r.best) : null;
              return (
                <tr key={r.label} className="border-b border-line last:border-0">
                  <td className="sticky left-0 bg-white p-3.5 text-xs font-medium text-ink-muted">{r.label}</td>
                  {list.map(b=>{
                    const raw = b[r.key]; const isBest = best!==null && raw===best;
                    return <td key={b.id} className={cn("p-3.5", isBest && "bg-signal-soft font-semibold text-signal-dark rounded-lg")}>{r.fmt?r.fmt(raw):String(raw)}{isBest && <Award size={12} className="inline ml-1 -mt-0.5"/>}</td>;
                  })}
                </tr>
              );
            })}
            <tr><td className="sticky left-0 bg-white p-3.5"/>
              {list.map(b=><td key={b.id} className="p-3.5"><Btn size="sm" onClick={()=>nav("apply",{bloggerId:b.id})}>Предложить</Btn></td>)}
            </tr>
          </tbody>
        </table>
      </Card>
    </div>
  );
}
 
/* =========================================================================================
   FAVORITES
   ========================================================================================= */
function Favorites(){
  const { favorites, nav } = useApp();
  const list = favorites.map(id=>BLOGGERS.find(b=>b.id===id)).filter(Boolean);
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 anim-in">
      <h1 className="f-display text-2xl font-semibold mb-6">Избранное</h1>
      {list.length===0 ? (
        <EmptyState icon={Heart} title="Пока нет избранных блогеров" subtitle="Нажимайте на иконку сердца в каталоге, чтобы сохранить интересные профили."
          action={<Btn onClick={()=>nav("catalog")}>Найти блогеров</Btn>} />
      ) : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map(b=><BloggerCard key={b.id} b={b}/>)}</div>}
    </div>
  );
}
 
/* =========================================================================================
   COLLECTIONS
   ========================================================================================= */
function Collections(){
  const { collections, setCollections, nav, addToast } = useApp();
  const [showNew,setShowNew] = useState(false);
  const [name,setName] = useState(""); const [desc,setDesc] = useState("");
  const active = collections.filter(c=>!c.archived);
  const archived = collections.filter(c=>c.archived);
  const create = () => {
    if(!name.trim()) return;
    setCollections(cs=>[...cs, { id:"col"+Date.now(), name:name.trim(), description:desc, bloggerIds:[], comments:{}, archived:false }]);
    setName(""); setDesc(""); setShowNew(false); addToast("Подборка создана","success");
  };
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 anim-in">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="f-display text-2xl font-semibold">Подборки</h1>
        <Btn icon={FolderPlus} onClick={()=>setShowNew(true)}>Создать подборку</Btn>
      </div>
      {active.length===0 ? <EmptyState icon={Folder} title="Нет активных подборок" subtitle="Создайте подборку, чтобы группировать блогеров под конкретную задачу — например, открытие ресторана." action={<Btn onClick={()=>setShowNew(true)}>Создать подборку</Btn>} /> : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {active.map(c=>(
            <Card key={c.id} className="p-5 cursor-pointer" onClick={()=>nav("collectionDetail",{ collectionId:c.id })}>
              <div className="flex items-center gap-2"><Folder size={17} className="text-flare"/><h3 className="f-display font-semibold flex-1 truncate">{c.name}</h3></div>
              <p className="mt-1 text-sm text-ink-muted line-clamp-2">{c.description||"Без описания"}</p>
              <div className="mt-3 flex -space-x-2">{c.bloggerIds.slice(0,5).map(id=>{ const b=BLOGGERS.find(x=>x.id===id); return b?<Avatar key={id} name={b.name} color={b.color} size={30} className="ring-2 ring-white"/>:null; })}</div>
              <div className="mt-3 text-xs text-ink-muted">{c.bloggerIds.length} блогеров</div>
            </Card>
          ))}
        </div>
      )}
      {archived.length>0 && (
        <div className="mt-10">
          <h2 className="f-display text-lg font-semibold mb-4 text-ink-muted">Архив</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 opacity-70">
            {archived.map(c=>(
              <Card key={c.id} className="p-5">
                <div className="flex items-center gap-2"><Archive size={17}/><h3 className="font-semibold flex-1 truncate">{c.name}</h3></div>
                <p className="mt-1 text-sm text-ink-muted">{c.bloggerIds.length} блогеров</p>
                <Btn size="sm" variant="outline" className="mt-3" onClick={()=>setCollections(cs=>cs.map(x=>x.id===c.id?{...x,archived:false}:x))}>Восстановить</Btn>
              </Card>
            ))}
          </div>
        </div>
      )}
      <Modal open={showNew} onClose={()=>setShowNew(false)} title="Новая подборка">
        <div className="space-y-3">
          <div><label className="text-xs font-medium text-ink-muted">Название</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="Например: Блогеры на открытие ресторана в Астане" className="mt-1 w-full rounded-lg border border-line px-3 py-2 text-sm ring-focus"/></div>
          <div><label className="text-xs font-medium text-ink-muted">Описание</label><textarea value={desc} onChange={e=>setDesc(e.target.value)} rows={3} className="mt-1 w-full rounded-lg border border-line px-3 py-2 text-sm ring-focus"/></div>
          <Btn full onClick={create}>Создать подборку</Btn>
        </div>
      </Modal>
    </div>
  );
}
 
function CollectionDetail({ params }){
  const { collections, setCollections, nav, addToast } = useApp();
  const c = collections.find(x=>x.id===params?.collectionId);
  const [comment,setComment] = useState("");
  if(!c) return <div className="mx-auto max-w-4xl px-4 py-16"><EmptyState title="Подборка не найдена" action={<Btn onClick={()=>nav("collections")}>К подборкам</Btn>}/></div>;
  const list = c.bloggerIds.map(id=>BLOGGERS.find(b=>b.id===id)).filter(Boolean);
  const move = (id,dir) => setCollections(cs=>cs.map(x=>{ if(x.id!==c.id) return x; const arr=[...x.bloggerIds]; const i=arr.indexOf(id); const j=i+dir; if(j<0||j>=arr.length) return x; [arr[i],arr[j]]=[arr[j],arr[i]]; return {...x,bloggerIds:arr}; }));
  const remove = (id) => setCollections(cs=>cs.map(x=>x.id===c.id?{...x,bloggerIds:x.bloggerIds.filter(bid=>bid!==id)}:x));
  const doExport = (type) => addToast(`Экспорт в ${type} сформирован (демо-режим, потребуется backend)`);
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 anim-in">
      <button onClick={()=>nav("collections")} className="mb-4 flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"><ArrowLeft size={15}/> К подборкам</button>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div><h1 className="f-display text-2xl font-semibold">{c.name}</h1><p className="text-sm text-ink-muted mt-1">{c.description}</p></div>
        <div className="flex flex-wrap gap-2">
          <Btn size="sm" variant="outline" icon={Copy} onClick={()=>{ setCollections(cs=>[...cs,{...c,id:"col"+Date.now(),name:c.name+" (копия)"}]); addToast("Подборка продублирована","success"); }}>Дублировать</Btn>
          <Btn size="sm" variant="outline" icon={Share2} onClick={()=>addToast("Ссылка на подборку скопирована")}>Поделиться</Btn>
          <Btn size="sm" variant="outline" icon={FileText} onClick={()=>doExport("PDF")}>PDF</Btn>
          <Btn size="sm" variant="outline" icon={FileSpreadsheet} onClick={()=>doExport("Excel")}>Excel</Btn>
          <Btn size="sm" variant="outline" icon={Archive} onClick={()=>{ setCollections(cs=>cs.map(x=>x.id===c.id?{...x,archived:true}:x)); nav("collections"); addToast("Подборка архивирована"); }}>Архивировать</Btn>
        </div>
      </div>
      {list.length===0 ? <EmptyState icon={Folder} title="В подборке пока нет блогеров" subtitle="Добавляйте блогеров из каталога кнопкой «В подборку»." action={<Btn onClick={()=>nav("catalog")}>Перейти в каталог</Btn>}/> : (
        <div className="space-y-3">
          {list.map((b,i)=>(
            <Card key={b.id} className="flex flex-wrap items-center gap-3 p-3.5">
              <div className="flex flex-col text-ink-muted"><button disabled={i===0} onClick={()=>move(b.id,-1)} className="disabled:opacity-30"><ChevronUp size={14}/></button><button disabled={i===list.length-1} onClick={()=>move(b.id,1)} className="disabled:opacity-30"><ChevronDown size={14}/></button></div>
              <Avatar name={b.name} color={b.color} size={40}/>
              <div className="min-w-0 flex-1 cursor-pointer" onClick={()=>nav("profile",{bloggerId:b.id})}>
                <div className="font-medium truncate hover:underline">{b.name}</div>
                <div className="text-xs text-ink-muted truncate">{b.city} · {formatNumber(b.followers)} подписчиков · от {formatPrice(b.priceFrom)}</div>
              </div>
              <TrustDial score={b.trust} size="sm"/>
              <button onClick={()=>remove(b.id)} className="text-ink-muted hover:text-rose"><Trash2 size={16}/></button>
            </Card>
          ))}
        </div>
      )}
      <Card className="mt-6 p-4">
        <label className="text-xs font-medium text-ink-muted">Комментарий к подборке</label>
        <div className="mt-1.5 flex gap-2"><input value={comment} onChange={e=>setComment(e.target.value)} placeholder="Добавить заметку для команды..." className="flex-1 rounded-lg border border-line px-3 py-2 text-sm ring-focus"/><Btn size="sm" onClick={()=>{ addToast("Комментарий добавлен","success"); setComment(""); }}>Добавить</Btn></div>
      </Card>
    </div>
  );
}
 
/* =========================================================================================
   APPLICATION (COOPERATION OFFER)
   ========================================================================================= */
const APP_STATUSES = ["Черновик","Отправлена","Просмотрена","Принято","Требуется уточнение","Отклонено","Завершено"];
const STATUS_TONE = { "Черновик":"slate","Отправлена":"signal","Просмотрена":"gold","Принято":"signal","Требуется уточнение":"gold","Отклонено":"rose","Завершено":"ink" };
 
function ApplicationPage({ params }){
  const { nav, addToast, setApplications, role } = useApp();
  const b = BLOGGERS.find(x=>x.id===params?.bloggerId);
  const [form,setForm] = useState({
    company:"", contact:"", campaign:"", task:"", format:FORMATS[2], social:b?.socials[0]||"Instagram",
    date:"", deadline:"", budget:"", payment:"Денежная оплата", brief:"", file:"", comment:"",
  });
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const submit = (status) => {
    if(!form.company || !form.task){ addToast("Заполните название компании и описание задачи","error"); return; }
    setApplications(apps=>[...apps, { id:"app"+Date.now(), bloggerId:b?.id, ...form, status, createdAt:"только что" }]);
    addToast(status==="Черновик"?"Заявка сохранена как черновик":"Заявка отправлена блогеру","success");
    nav(role==="business"?"business-dashboard":"profile", role==="business"?{ section:"applications" }:{ bloggerId:b?.id });
  };
  if(!b) return <div className="mx-auto max-w-4xl px-4 py-16"><EmptyState title="Блогер не найден" action={<Btn onClick={()=>nav("catalog")}>В каталог</Btn>}/></div>;
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8 anim-in">
      <button onClick={()=>nav("profile",{bloggerId:b.id})} className="mb-4 flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"><ArrowLeft size={15}/> Назад к профилю</button>
      <div className="mb-6 flex items-center gap-3">
        <Avatar name={b.name} color={b.color} size={48}/>
        <div><h1 className="f-display text-xl font-semibold">Заявка на сотрудничество</h1><p className="text-sm text-ink-muted">Блогеру: {b.name} · {b.handle}</p></div>
      </div>
      <Card className="p-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Название компании *"><input value={form.company} onChange={e=>set("company",e.target.value)} className="in" placeholder="ТОО Coffee Lab"/></Field>
          <Field label="Контактное лицо"><input value={form.contact} onChange={e=>set("contact",e.target.value)} className="in" placeholder="Имя и должность"/></Field>
        </div>
        <Field label="Название кампании"><input value={form.campaign} onChange={e=>set("campaign",e.target.value)} className="in" placeholder="Открытие второй точки"/></Field>
        <Field label="Описание задачи *"><textarea value={form.task} onChange={e=>set("task",e.target.value)} rows={3} className="in" placeholder="Что должен сделать блогер, какая цель кампании"/></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Формат размещения"><select value={form.format} onChange={e=>set("format",e.target.value)} className="in">{FORMATS.map(f=><option key={f}>{f}</option>)}</select></Field>
          <Field label="Социальная сеть"><select value={form.social} onChange={e=>set("social",e.target.value)} className="in">{SOCIALS.map(s=><option key={s}>{s}</option>)}</select></Field>
          <Field label="Желаемая дата"><input type="date" value={form.date} onChange={e=>set("date",e.target.value)} className="in"/></Field>
          <Field label="Дедлайн"><input type="date" value={form.deadline} onChange={e=>set("deadline",e.target.value)} className="in"/></Field>
        </div>
        <Field label="Бюджет, ₸"><input type="number" value={form.budget} onChange={e=>set("budget",e.target.value)} className="in" placeholder="150000"/></Field>
        <div>
          <label className="text-xs font-medium text-ink-muted">Формат оплаты</label>
          <div className="mt-1.5 flex flex-wrap gap-2">{["Бартер","Денежная оплата","Смешанный формат"].map(p=><Chip key={p} active={form.payment===p} onClick={()=>set("payment",p)}>{p}</Chip>)}</div>
        </div>
        <Field label="Техническое задание"><textarea value={form.brief} onChange={e=>set("brief",e.target.value)} rows={3} className="in" placeholder="Ключевые тезисы, что нельзя говорить, хэштеги..."/></Field>
        <div>
          <label className="text-xs font-medium text-ink-muted">Файлы</label>
          <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-line py-6 text-sm text-ink-muted hover:border-flare hover:text-flare">
            <Paperclip size={16}/> {form.file || "Прикрепить бриф или референсы"}
            <input type="file" className="hidden" onChange={e=>set("file", e.target.files[0]?.name || "")}/>
          </label>
        </div>
        <Field label="Комментарий"><textarea value={form.comment} onChange={e=>set("comment",e.target.value)} rows={2} className="in" placeholder="Дополнительные пожелания"/></Field>
        <div className="flex gap-3 pt-2">
          <Btn variant="outline" className="flex-1" onClick={()=>submit("Черновик")}>Сохранить черновик</Btn>
          <Btn className="flex-1" icon={Send} onClick={()=>submit("Отправлена")}>Отправить заявку</Btn>
        </div>
      </Card>
      <style>{`.in{ width:100%; border:1px solid var(--line); border-radius:0.75rem; padding:0.55rem 0.75rem; font-size:0.875rem; } .in:focus{ outline:2px solid var(--signal); outline-offset:1px; }`}</style>
    </div>
  );
}
function Field({ label, children }){ return <div><label className="text-xs font-medium text-ink-muted">{label}</label><div className="mt-1.5">{children}</div></div>; }
 
/* =========================================================================================
   REVIEW MODAL
   ========================================================================================= */
function StarPicker({ value, onChange }){
  return <div className="flex gap-1">{[1,2,3,4,5].map(n=><button key={n} onClick={()=>onChange(n)}><Star size={22} className={n<=value?"fill-gold":""} style={{color:n<=value?"#F5B301":"#D8D8D2"}}/></button>)}</div>;
}
function ReviewModal({ open, onClose, blogger, company }){
  const { addReview, addToast } = useApp();
  const [dims,setDims] = useState({ deadlines:5, communication:5, quality:5, brief:5, result:5 });
  const [comment,setComment] = useState("");
  const overall = +(Object.values(dims).reduce((a,c)=>a+c,0)/5).toFixed(1);
  const submit = () => {
    addReview({ id:"urev"+Date.now(), bloggerId:blogger.id, company:company||"Ваша компания", rating:Math.round(overall), comment, date:"сегодня", format:blogger.formats[0], reply:null, ...dims });
    addToast("Отзыв опубликован, спасибо!","success"); onClose();
  };
  if(!blogger) return null;
  return (
    <Modal open={open} onClose={onClose} title={`Отзыв о сотрудничестве — ${blogger.name}`}>
      <div className="space-y-4">
        {[["deadlines","Соблюдение сроков"],["communication","Коммуникация"],["quality","Качество контента"],["brief","Соответствие ТЗ"],["result","Результат"]].map(([k,l])=>(
          <div key={k} className="flex items-center justify-between"><span className="text-sm">{l}</span><StarPicker value={dims[k]} onChange={v=>setDims(d=>({...d,[k]:v}))}/></div>
        ))}
        <div className="rounded-lg bg-paper2 p-3 flex items-center justify-between text-sm"><span>Общая оценка</span><StarRating value={overall}/></div>
        <textarea value={comment} onChange={e=>setComment(e.target.value)} rows={3} placeholder="Расскажите о сотрудничестве..." className="in"/>
        <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-line py-3 text-sm text-ink-muted hover:border-flare hover:text-flare"><Camera size={15}/> Добавить фото или видео</button>
        <Btn full onClick={submit}>Опубликовать отзыв</Btn>
      </div>
    </Modal>
  );
}
 
/* =========================================================================================
   MESSAGES
   ========================================================================================= */
function Messages({ params }){
  const { dialogs, setDialogs, addToast, role } = useApp();
  const initial = params?.bloggerId ? dialogs.find(d=>d.bloggerId===params.bloggerId)?.id : dialogs[0]?.id;
  const [activeId,setActiveId] = useState(initial || dialogs[0]?.id);
  const [text,setText] = useState("");
  const [search,setSearch] = useState("");
  const scrollRef = useRef(null);
  useEffect(()=>{ if(initial) setActiveId(initial); },[initial]);
  useEffect(()=>{ scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight); },[activeId, dialogs]);
 
  const active = dialogs.find(d=>d.id===activeId);
  const activeBlogger = active ? BLOGGERS.find(b=>b.id===active.bloggerId) : null;
  const filteredDialogs = dialogs.filter(d=>{
    const b = BLOGGERS.find(x=>x.id===d.bloggerId);
    return !search || (b?.name.toLowerCase().includes(search.toLowerCase()) || d.company.toLowerCase().includes(search.toLowerCase()));
  }).sort((a,b)=> (b.pinned-a.pinned));
 
  const send = () => {
    if(!text.trim()) return;
    setDialogs(ds=>ds.map(d=>d.id===activeId?{...d, messages:[...d.messages,{ from: role==="blogger"?"blogger":"business", text, time:"сейчас" }], lastMsg:text, time:"сейчас"}:d));
    setText("");
  };
  const togglePin = (id) => setDialogs(ds=>ds.map(d=>d.id===id?{...d,pinned:!d.pinned}:d));
 
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 anim-in">
      <h1 className="f-display text-2xl font-semibold mb-5">Сообщения</h1>
      <Card className="grid overflow-hidden lg:grid-cols-[300px_1fr]" hover={false} style={{height:"70vh"}}>
        <div className="border-b lg:border-b-0 lg:border-r border-line flex flex-col">
          <div className="p-3 border-b border-line"><div className="flex items-center gap-2 rounded-lg border border-line px-2.5 py-1.5"><Search size={14} className="text-ink-muted"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Поиск диалогов" className="w-full bg-transparent text-sm outline-none"/></div></div>
          <div className="flex-1 overflow-y-auto">
            {filteredDialogs.map(d=>{
              const b = BLOGGERS.find(x=>x.id===d.bloggerId);
              return (
                <button key={d.id} onClick={()=>setActiveId(d.id)} className={cn("flex w-full items-start gap-2.5 px-3 py-3 text-left hover:bg-paper2 border-b border-line/60", activeId===d.id && "bg-paper2")}>
                  <Avatar name={b?.name||"?"} color={b?.color||"#5B6178"} size={38}/>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1"><span className="truncate text-sm font-medium">{role==="blogger"?d.company:b?.name}</span>{d.pinned && <Pin size={11} className="text-flare"/>}<span className="ml-auto text-[11px] text-ink-muted">{d.time}</span></div>
                    <div className="truncate text-xs text-ink-muted">{d.lastMsg}</div>
                  </div>
                  {d.unread>0 && <span className="mt-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-flare px-1 text-[10px] text-white">{d.unread}</span>}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col">
          {active ? (
            <>
              <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
                <Avatar name={activeBlogger?.name||"?"} color={activeBlogger?.color||"#5B6178"} size={36}/>
                <div className="min-w-0 flex-1"><div className="text-sm font-medium truncate">{role==="blogger"?active.company:activeBlogger?.name}</div><div className="text-xs text-ink-muted">{activeBlogger?.online?"в сети":"был(а) недавно"}</div></div>
                <button onClick={()=>togglePin(active.id)} className="rounded-full p-2 hover:bg-paper2"><Pin size={16} className={active.pinned?"text-flare fill-flare":""}/></button>
                <button onClick={()=>addToast("Пользователь заблокирован (демо)")} className="rounded-full p-2 hover:bg-paper2"><Ban size={16}/></button>
                <button onClick={()=>addToast("Жалоба отправлена модератору (демо)")} className="rounded-full p-2 hover:bg-paper2"><Flag size={16}/></button>
              </div>
              <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
                {active.messages.map((m,i)=>(
                  <div key={i} className={cn("flex", m.from==="business"?"justify-end":"justify-start")}>
                    <div className={cn("max-w-[75%] rounded-2xl px-3.5 py-2.5 text-sm", m.from==="business"?"bg-ink text-white rounded-br-sm":"bg-paper2 text-ink rounded-bl-sm")}>
                      {m.text}
                      <div className={cn("mt-1 text-[10px]", m.from==="business"?"text-white/50":"text-ink-muted")}>{m.time} {m.from==="business" && <Check size={10} className="inline"/>}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-line p-3">
                <div className="mb-2 flex flex-wrap gap-1.5">{QUICK_REPLIES.slice(0,3).map(q=><button key={q} onClick={()=>setText(q)} className="rounded-full bg-paper2 px-2.5 py-1 text-xs hover:bg-line">{q}</button>)}</div>
                <div className="flex items-center gap-2">
                  <button onClick={()=>addToast("Прикрепление файлов доступно в демо-интерфейсе")} className="rounded-full p-2 hover:bg-paper2 text-ink-muted"><Paperclip size={17}/></button>
                  <button onClick={()=>addToast("Отправка ТЗ доступна в демо-интерфейсе")} className="rounded-full p-2 hover:bg-paper2 text-ink-muted"><ClipboardList size={17}/></button>
                  <input value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Написать сообщение..." className="flex-1 rounded-full border border-line px-4 py-2 text-sm ring-focus"/>
                  <button onClick={send} className="rounded-full bg-flare p-2.5 text-white hover:bg-[var(--flare-dark)]"><Send size={16}/></button>
                </div>
              </div>
            </>
          ) : <EmptyState icon={MessageCircle} title="Нет диалогов" subtitle="Начните переписку из профиля блогера."/>}
        </div>
      </Card>
    </div>
  );
}

export {
  AppCtx,
  useApp,
  GlobalStyles,
  Nav,
  Footer,
  Home,
  Catalog,
  BloggerProfile,
  Compare,
  Favorites,
  Collections,
  CollectionDetail,
  ApplicationPage,
  Messages,
  BloggerCard,
  Card,
  Btn,
  Badge,
  TrustDial,
  StarRating,
  Avatar,
  EmptyState,
  Toaster,
  BLOGGERS,
  COMPANIES,
  CAMPAIGNS,
  REVIEWS,
  DIALOGS_SEED,
  TARIFFS_BLOGGER,
  TARIFFS_BUSINESS,
  formatNumber,
  formatPrice,
};
