import React, { useMemo, useState } from "react";
import {
  BarChart3,
  Briefcase,
  Building2,
  Check,
  Crown,
  Eye,
  FileText,
  Gauge,
  Heart,
  MessageCircle,
  Pencil,
  Send,
  ShieldAlert,
  Sparkles,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Avatar,
  Badge,
  BLOGGERS,
  Btn,
  CAMPAIGNS,
  Card,
  COMPANIES,
  formatNumber,
  formatPrice,
  REVIEWS,
  TARIFFS_BLOGGER,
  TARIFFS_BUSINESS,
  TrustDial,
  useApp,
} from "./InfluenceHub";

const activityData = [
  { day: "Пн", views: 620 },
  { day: "Вт", views: 840 },
  { day: "Ср", views: 760 },
  { day: "Чт", views: 1180 },
  { day: "Пт", views: 1320 },
  { day: "Сб", views: 980 },
  { day: "Вс", views: 1440 },
];

function PageHead({ eyebrow, title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-flare">{eyebrow}</div>
        <h1 className="f-display text-2xl font-semibold sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function Stat({ icon: Icon, label, value, hint, tone = "signal" }) {
  const tones = {
    signal: "bg-signal-soft text-signal-dark",
    flare: "bg-flare-soft text-flare",
    gold: "bg-gold-soft text-gold",
    ink: "bg-ink text-white",
  };
  return (
    <Card className="p-5">
      <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${tones[tone]}`}>
        <Icon size={19} />
      </div>
      <div className="f-mono text-2xl font-semibold">{value}</div>
      <div className="mt-1 text-sm font-medium">{label}</div>
      {hint && <div className="mt-1 text-xs text-ink-muted">{hint}</div>}
    </Card>
  );
}

export function BusinessDashboard() {
  const { favorites, applications, dialogs, nav, addToast } = useApp();
  const recent = applications.slice(-4).reverse();
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <PageHead
        eyebrow="Кабинет бизнеса"
        title="Добрый день, команда Qazaq Coffee"
        subtitle="Ключевые показатели и текущие задачи по рекламным кампаниям."
        action={<Btn icon={Send} onClick={() => nav("catalog")}>Найти блогера</Btn>}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={Heart} label="Сохранено блогеров" value={favorites.length} hint="В избранном" />
        <Stat icon={FileText} label="Активные заявки" value={applications.filter((a) => a.status !== "Завершено").length} hint="2 требуют ответа" tone="flare" />
        <Stat icon={Briefcase} label="Кампании" value={CAMPAIGNS.length} hint="3 в работе" tone="gold" />
        <Stat icon={MessageCircle} label="Диалоги" value={dialogs.length} hint="Есть новые сообщения" tone="ink" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_.65fr]">
        <Card className="p-5" hover={false}>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="f-display text-lg font-semibold">Заявки</h2>
              <p className="text-sm text-ink-muted">Последние обращения к блогерам</p>
            </div>
            <Btn size="sm" variant="outline" onClick={() => nav("catalog")}>Новая заявка</Btn>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="border-b border-line text-xs text-ink-muted">
                <tr><th className="pb-3">Блогер</th><th className="pb-3">Кампания</th><th className="pb-3">Бюджет</th><th className="pb-3">Статус</th></tr>
              </thead>
              <tbody>
                {recent.map((application) => {
                  const blogger = BLOGGERS.find((b) => b.id === application.bloggerId) || BLOGGERS[0];
                  return (
                    <tr key={application.id} className="border-b border-line last:border-0">
                      <td className="py-3"><div className="flex items-center gap-2"><Avatar name={blogger.name} color={blogger.color} size={32}/><span className="font-medium">{blogger.name}</span></div></td>
                      <td className="py-3 text-ink-muted">{application.campaign || "Летняя активация"}</td>
                      <td className="py-3 f-mono">{application.budget ? `${application.budget} ₸` : "350 000 ₸"}</td>
                      <td className="py-3"><Badge tone={application.status === "Принято" ? "signal" : "gold"}>{application.status}</Badge></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="p-5" hover={false}>
          <h2 className="f-display text-lg font-semibold">Последние сообщения</h2>
          <div className="mt-4 space-y-4">
            {dialogs.slice(0, 4).map((dialog) => {
              const blogger = BLOGGERS.find((b) => b.id === dialog.bloggerId) || BLOGGERS[0];
              return (
                <button key={dialog.id} onClick={() => nav("messages", { bloggerId: blogger.id })} className="flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-paper2">
                  <Avatar name={blogger.name} color={blogger.color} size={38}/>
                  <div className="min-w-0 flex-1"><div className="truncate text-sm font-medium">{blogger.name}</div><div className="truncate text-xs text-ink-muted">{dialog.lastMsg}</div></div>
                  {dialog.unread > 0 && <span className="h-2 w-2 rounded-full bg-flare" />}
                </button>
              );
            })}
          </div>
          <Btn full variant="outline" className="mt-4" onClick={() => nav("messages")}>Все сообщения</Btn>
        </Card>
      </div>

      <Card className="mt-6 p-5" hover={false}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><h2 className="f-display text-lg font-semibold">Кампании</h2><p className="text-sm text-ink-muted">Рабочая сводка по текущим размещениям</p></div>
          <Btn size="sm" variant="outline" onClick={() => addToast("Черновик кампании создан", "success")}>Создать кампанию</Btn>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {CAMPAIGNS.slice(0, 3).map((campaign, index) => (
            <div key={campaign.id} className="rounded-xl border border-line p-4">
              <div className="flex items-center justify-between"><Badge tone={index === 0 ? "signal" : "slate"}>{index === 0 ? "В работе" : "Планируется"}</Badge><span className="text-xs text-ink-muted">{campaign.deadline}</span></div>
              <h3 className="mt-3 font-medium">{campaign.name}</h3>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-paper2"><div className="h-full rounded-full bg-signal" style={{ width: `${42 + index * 18}%` }}/></div>
            </div>
          ))}
        </div>
      </Card>
    </main>
  );
}

export function BloggerDashboard() {
  const { bloggerProfile, setBloggerProfile, addToast } = useApp();
  const [editing, setEditing] = useState(false);
  const update = (key, value) => setBloggerProfile((current) => ({ ...current, [key]: value }));
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <PageHead
        eyebrow="Кабинет блогера"
        title="Управление профилем"
        subtitle="Обновляйте информацию и отслеживайте интерес бизнеса."
        action={<Btn icon={Pencil} variant={editing ? "signal" : "outline"} onClick={() => setEditing((value) => !value)}>{editing ? "Готово" : "Редактировать"}</Btn>}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={Eye} label="Просмотры профиля" value="4 820" hint="+18% за месяц" />
        <Stat icon={FileText} label="Новые заявки" value="12" hint="5 требуют ответа" tone="flare" />
        <Stat icon={Star} label="Рейтинг" value="4.9" hint="38 подтверждённых отзывов" tone="gold" />
        <Card className="flex items-center justify-center p-5"><TrustDial score={bloggerProfile.trust} size="md" showLabel /></Card>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[.75fr_1.25fr]">
        <Card className="p-6" hover={false}>
          <div className="flex items-center gap-4">
            <Avatar name={bloggerProfile.name} color="#12B7A6" size={64}/>
            <div><h2 className="f-display text-xl font-semibold">{bloggerProfile.name}</h2><p className="text-sm text-ink-muted">{bloggerProfile.handle}</p><Badge tone="signal" className="mt-2"><Check size={12}/> Профиль подтверждён</Badge></div>
          </div>
          <div className="mt-6 space-y-4">
            <label className="block text-xs font-medium text-ink-muted">Имя<input disabled={!editing} value={bloggerProfile.name} onChange={(event) => update("name", event.target.value)} className="mt-1.5 w-full rounded-xl border border-line px-3 py-2 text-sm disabled:bg-paper2"/></label>
            <label className="block text-xs font-medium text-ink-muted">Город<select disabled={!editing} value={bloggerProfile.city} onChange={(event) => update("city", event.target.value)} className="mt-1.5 w-full rounded-xl border border-line px-3 py-2 text-sm disabled:bg-paper2"><option>Астана</option><option>Алматы</option><option>Шымкент</option><option>Караганда</option></select></label>
            <label className="block text-xs font-medium text-ink-muted">О себе<textarea disabled={!editing} value={bloggerProfile.bio} onChange={(event) => update("bio", event.target.value)} rows={4} className="mt-1.5 w-full rounded-xl border border-line px-3 py-2 text-sm disabled:bg-paper2"/></label>
            {editing && <Btn full onClick={() => { setEditing(false); addToast("Изменения профиля сохранены", "success"); }}>Сохранить изменения</Btn>}
          </div>
        </Card>
        <div className="space-y-6">
          <Card className="p-5" hover={false}>
            <div className="flex items-center justify-between"><div><h2 className="f-display text-lg font-semibold">Просмотры профиля</h2><p className="text-sm text-ink-muted">Последние 7 дней</p></div><Badge tone="signal"><TrendingUp size={12}/> +18%</Badge></div>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activityData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4DF"/><XAxis dataKey="day" axisLine={false} tickLine={false}/><YAxis hide/><Tooltip/><Bar dataKey="views" fill="#12B7A6" radius={[6, 6, 0, 0]}/></BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
          <Card className="p-5" hover={false}>
            <h2 className="f-display text-lg font-semibold">Цена размещения</h2>
            <div className="mt-4 flex items-end gap-3">
              <label className="flex-1 text-xs font-medium text-ink-muted">Stories, от<input disabled={!editing} type="number" value={bloggerProfile.price} onChange={(event) => update("price", Number(event.target.value))} className="mt-1.5 w-full rounded-xl border border-line px-3 py-2 text-sm disabled:bg-paper2"/></label>
              <span className="pb-2 text-sm text-ink-muted">₸</span>
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}

export function AdminDashboard() {
  const tabs = ["Пользователи", "Блогеры", "Компании", "Отзывы", "Жалобы"];
  const [tab, setTab] = useState(tabs[0]);
  const rows = useMemo(() => {
    if (tab === "Блогеры") return BLOGGERS.slice(0, 8).map((b) => ({ name: b.name, meta: `${b.city} · ${b.categories[0]}`, status: b.verified ? "Проверен" : "На проверке", value: `Trust ${b.trust}` }));
    if (tab === "Компании") return COMPANIES.map((c) => ({ name: c.name, meta: c.industry, status: "Активна", value: `${c.campaigns} кампаний` }));
    if (tab === "Отзывы") return REVIEWS.slice(0, 8).map((r) => ({ name: r.company, meta: r.comment, status: "Опубликован", value: `${r.rating}/5` }));
    if (tab === "Жалобы") return BLOGGERS.slice(0, 5).map((b, i) => ({ name: b.name, meta: i % 2 ? "Спор по срокам публикации" : "Проверка статистики", status: i < 2 ? "Новая" : "Рассмотрена", value: `#IH-${1200 + i}` }));
    return BLOGGERS.slice(0, 6).map((b, i) => ({ name: i % 2 ? COMPANIES[i % COMPANIES.length].name : b.name, meta: i % 2 ? "Бизнес" : "Блогер", status: "Активен", value: `ID ${1000 + i}` }));
  }, [tab]);
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <PageHead eyebrow="Администрирование" title="Центр управления" subtitle="Сводка пользователей, контента и обращений платформы." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={Users} label="Пользователи" value="2 418" hint="+126 за месяц" />
        <Stat icon={Sparkles} label="Блогеры" value={BLOGGERS.length} hint="4 на проверке" tone="flare" />
        <Stat icon={Building2} label="Компании" value={COMPANIES.length} hint="Все активны" tone="gold" />
        <Stat icon={ShieldAlert} label="Жалобы" value="7" hint="2 новые" tone="ink" />
      </div>
      <Card className="mt-6 overflow-hidden" hover={false}>
        <div className="flex gap-1 overflow-x-auto border-b border-line p-3">
          {tabs.map((item) => <button key={item} onClick={() => setTab(item)} className={`rounded-full px-4 py-2 text-sm font-medium ${tab === item ? "bg-ink text-white" : "text-ink-muted hover:bg-paper2"}`}>{item}</button>)}
        </div>
        <div className="overflow-x-auto p-5">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="border-b border-line text-xs text-ink-muted"><tr><th className="pb-3">Название</th><th className="pb-3">Детали</th><th className="pb-3">Статус</th><th className="pb-3">Показатель</th><th className="pb-3"></th></tr></thead>
            <tbody>{rows.map((row, index) => <tr key={`${row.name}-${index}`} className="border-b border-line last:border-0"><td className="py-3 font-medium">{row.name}</td><td className="max-w-xs truncate py-3 text-ink-muted">{row.meta}</td><td className="py-3"><Badge tone={row.status.includes("Новая") || row.status.includes("провер") ? "gold" : "signal"}>{row.status}</Badge></td><td className="py-3 f-mono text-xs">{row.value}</td><td className="py-3 text-right"><button className="text-sm text-signal-dark hover:underline">Открыть</button></td></tr>)}</tbody>
          </table>
        </div>
      </Card>
    </main>
  );
}

function PricingCard({ plan, annual, active, onSelect, featured }) {
  const monthly = annual ? Math.round(plan.price * 0.8) : plan.price;
  return (
    <Card className={`relative flex h-full flex-col p-6 ${featured ? "border-signal shadow-lg" : ""}`} hover={false}>
      {featured && <Badge tone="signal" className="absolute right-4 top-4"><Crown size={12}/> Популярный</Badge>}
      <h3 className="f-display text-xl font-semibold">{plan.name}</h3>
      <div className="mt-4"><span className="f-mono text-3xl font-semibold">{monthly === 0 ? "0 ₸" : formatPrice(monthly)}</span>{monthly > 0 && <span className="text-sm text-ink-muted"> / мес.</span>}</div>
      <ul className="my-6 flex-1 space-y-3">{plan.features.map((feature) => <li key={feature} className="flex gap-2 text-sm"><Check size={16} className="mt-0.5 shrink-0 text-signal"/><span>{feature}</span></li>)}</ul>
      <Btn full variant={active ? "signal" : featured ? "primary" : "outline"} onClick={onSelect}>{active ? "Текущий тариф" : "Выбрать тариф"}</Btn>
    </Card>
  );
}

export function PricingPage() {
  const { plans, setPlans, addToast } = useApp();
  const [audience, setAudience] = useState("business");
  const [annual, setAnnual] = useState(true);
  const tariffs = audience === "business" ? TARIFFS_BUSINESS : TARIFFS_BLOGGER;
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <Badge tone="signal"><Gauge size={12}/> Прозрачные тарифы</Badge>
        <h1 className="f-display mt-4 text-3xl font-semibold sm:text-4xl">Выберите возможности под свои задачи</h1>
        <p className="mt-3 text-ink-muted">Платёжный шлюз не подключён: выбор сохраняется локально для демонстрации.</p>
      </div>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <div className="rounded-full bg-paper2 p-1"><button onClick={() => setAudience("business")} className={`rounded-full px-4 py-2 text-sm font-medium ${audience === "business" ? "bg-white shadow-sm" : "text-ink-muted"}`}>Для бизнеса</button><button onClick={() => setAudience("blogger")} className={`rounded-full px-4 py-2 text-sm font-medium ${audience === "blogger" ? "bg-white shadow-sm" : "text-ink-muted"}`}>Для блогеров</button></div>
        <button onClick={() => setAnnual((value) => !value)} className="rounded-full border border-line px-4 py-2 text-sm"><span className={annual ? "font-semibold text-signal-dark" : ""}>Годовая оплата −20%</span></button>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {tariffs.map((plan, index) => <PricingCard key={plan.id} plan={plan} annual={annual} featured={index === 1} active={plans[audience] === plan.id} onSelect={() => { setPlans((current) => ({ ...current, [audience]: plan.id })); addToast(`Тариф «${plan.name}» выбран`, "success"); }}/>)}
      </div>
    </main>
  );
}
