import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  AppCtx,
  ApplicationPage,
  BLOGGERS,
  BloggerProfile,
  Catalog,
  CollectionDetail,
  Collections,
  Compare,
  DIALOGS_SEED,
  Favorites,
  Footer,
  GlobalStyles,
  Home,
  Messages,
  Nav,
  Toaster,
} from "./InfluenceHub";
import {
  AdminDashboard,
  BloggerDashboard,
  BusinessDashboard,
  PricingPage,
} from "./DashboardPages";

function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? fallback : JSON.parse(saved);
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

function currentPage(pathname) {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/catalog")) return "catalog";
  if (pathname.startsWith("/pricing")) return "pricing";
  if (pathname.startsWith("/business")) return "business-dashboard";
  if (pathname.startsWith("/blogger")) return "blogger-dashboard";
  if (pathname.startsWith("/admin")) return "admin-dashboard";
  if (pathname.startsWith("/favorites")) return "favorites";
  if (pathname.startsWith("/compare")) return "compare";
  if (pathname.startsWith("/collections")) return "collections";
  if (pathname.startsWith("/messages")) return "messages";
  if (pathname.startsWith("/bloggers/")) return "profile";
  return "home";
}

function CatalogRoute() {
  const location = useLocation();
  return <Catalog params={location.state || {}} />;
}

function BloggerRoute() {
  const { id } = useParams();
  return <BloggerProfile params={{ bloggerId: id }} />;
}

function CollectionRoute() {
  const { id } = useParams();
  return <CollectionDetail params={{ collectionId: id }} />;
}

function MessagesRoute() {
  const { bloggerId } = useParams();
  return <Messages params={{ bloggerId }} />;
}

function ApplicationRoute() {
  const { bloggerId } = useParams();
  return <ApplicationPage params={{ bloggerId }} />;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [role, setRole] = useStoredState("ih-role", "guest");
  const [favorites, setFavorites] = useStoredState("ih-favorites", []);
  const [compareList, setCompareList] = useStoredState("ih-compare", []);
  const [collections, setCollections] = useStoredState("ih-collections", [
    {
      id: "launch",
      name: "Запуск летней веранды",
      description: "Food и lifestyle-блогеры для открытия новой локации.",
      bloggerIds: BLOGGERS.slice(0, 4).map((blogger) => blogger.id),
      comments: {},
      archived: false,
    },
    {
      id: "ugc",
      name: "UGC для осенней кампании",
      description: "Креаторы для коротких вертикальных видео.",
      bloggerIds: BLOGGERS.slice(8, 11).map((blogger) => blogger.id),
      comments: {},
      archived: false,
    },
  ]);
  const [dialogs, setDialogs] = useStoredState("ih-dialogs", DIALOGS_SEED);
  const [applications, setApplications] = useStoredState("ih-applications", [
    { id: "application-1", bloggerId: BLOGGERS[2].id, campaign: "Летнее меню", budget: "480000", status: "Принято" },
    { id: "application-2", bloggerId: BLOGGERS[5].id, campaign: "Открытие кофейни", budget: "320000", status: "Просмотрена" },
    { id: "application-3", bloggerId: BLOGGERS[8].id, campaign: "UGC-серия", budget: "250000", status: "Отправлена" },
  ]);
  const [plans, setPlans] = useStoredState("ih-plans", { business: "free", blogger: "free" });
  const [bloggerProfile, setBloggerProfile] = useStoredState("ih-blogger-profile", {
    name: "Айгерим Ахметова",
    handle: "@aigerim.daily",
    city: "Алматы",
    bio: "Lifestyle и food-контент о городской жизни, локальных брендах и красивых местах Казахстана.",
    price: 85000,
    trust: 91,
  });
  const [userReviews, setUserReviews] = useStoredState("ih-user-reviews", []);
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const addToast = useCallback((message, type = "info") => {
    const id = Date.now() + Math.random();
    setToasts((current) => [...current, { id, message, type }]);
    window.setTimeout(() => removeToast(id), 3200);
  }, [removeToast]);

  const nav = useCallback((page, params = {}) => {
    const routes = {
      home: "/",
      catalog: "/catalog",
      favorites: "/favorites",
      compare: "/compare",
      collections: "/collections",
      messages: params.bloggerId ? `/messages/${params.bloggerId}` : "/messages",
      pricing: "/pricing",
      "business-dashboard": "/business",
      "blogger-dashboard": "/blogger",
      "admin-dashboard": "/admin",
      profile: `/bloggers/${params.bloggerId || BLOGGERS[0].id}`,
      collectionDetail: `/collections/${params.collectionId}`,
      apply: `/apply/${params.bloggerId || BLOGGERS[0].id}`,
    };
    navigate(routes[page] || "/", { state: params });
  }, [navigate]);

  const toggleFavorite = useCallback((bloggerId) => {
    setFavorites((current) => current.includes(bloggerId)
      ? current.filter((id) => id !== bloggerId)
      : [...current, bloggerId]);
  }, [setFavorites]);

  const toggleCompare = useCallback((bloggerId) => {
    setCompareList((current) => {
      if (current.includes(bloggerId)) return current.filter((id) => id !== bloggerId);
      if (current.length >= 10) {
        addToast("В сравнении может быть не более 10 блогеров", "error");
        return current;
      }
      return [...current, bloggerId];
    });
  }, [addToast, setCompareList]);

  const addReview = useCallback((review) => {
    setUserReviews((current) => [...current, review]);
  }, [setUserReviews]);

  const contextValue = useMemo(() => ({
    role,
    setRole,
    page: currentPage(location.pathname),
    nav,
    favorites,
    setFavorites,
    toggleFavorite,
    compareList,
    setCompareList,
    toggleCompare,
    collections,
    setCollections,
    dialogs,
    setDialogs,
    applications,
    setApplications,
    plans,
    setPlans,
    bloggerProfile,
    setBloggerProfile,
    userReviews,
    addReview,
    addToast,
  }), [
    role,
    setRole,
    location.pathname,
    nav,
    favorites,
    setFavorites,
    toggleFavorite,
    compareList,
    setCompareList,
    toggleCompare,
    collections,
    setCollections,
    dialogs,
    setDialogs,
    applications,
    setApplications,
    plans,
    setPlans,
    bloggerProfile,
    setBloggerProfile,
    userReviews,
    addReview,
    addToast,
  ]);

  return (
    <AppCtx.Provider value={contextValue}>
      <GlobalStyles />
      <div className="ih min-h-screen">
        <ScrollToTop />
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<CatalogRoute />} />
          <Route path="/bloggers/:id" element={<BloggerRoute />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/collections/:id" element={<CollectionRoute />} />
          <Route path="/messages" element={<MessagesRoute />} />
          <Route path="/messages/:bloggerId" element={<MessagesRoute />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/business" element={<BusinessDashboard />} />
          <Route path="/blogger" element={<BloggerDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/apply/:bloggerId" element={<ApplicationRoute />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
        <Toaster toasts={toasts} remove={removeToast} />
      </div>
    </AppCtx.Provider>
  );
}
