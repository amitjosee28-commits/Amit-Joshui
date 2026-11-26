import React, { useEffect, useState } from "react";
import { ref, onValue, runTransaction } from "firebase/database";
import { db } from "./firebase";
import {
  defaultPortfolioData,
  PortfolioData,
} from "./utils/defaultData";
import PortalUnderConstruction from "./components/PortalUnderConstruction";
import CyberScannerBackground from "./components/CyberScannerBackground";
import BlogEditorialPage from "./components/BlogEditorialPage";
import BlogReaderPage from "./components/BlogReaderPage";
import FormFillupModal from "./components/FormFillupModal";
import NotFound404 from "./components/NotFound404";

type RouteView =
  | { type: "home" }
  | { type: "blog-list" }
  | { type: "blog-detail"; slug: string }
  | { type: "not-found" };

function parseRoute(pathname: string): RouteView {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/" || clean === "/index.html") {
    return { type: "home" };
  }
  if (clean === "/blog") {
    return { type: "blog-list" };
  }
  if (clean.startsWith("/blog/")) {
    const slug = decodeURIComponent(clean.slice("/blog/".length));
    if (slug) return { type: "blog-detail", slug };
  }
  return { type: "not-found" };
}

export default function App() {
  const [data, setData] = useState<PortfolioData>(defaultPortfolioData);
  const [route, setRoute] = useState<RouteView>(() =>
    parseRoute(window.location.pathname)
  );
  const [formModalState, setFormModalState] = useState<{
    isOpen: boolean;
    title: string;
    targetId: string;
  }>({ isOpen: false, title: "", targetId: "" });

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const formTarget = params.get("form");
    if (formTarget) {
      setFormModalState({
        isOpen: true,
        title: params.get("title") || "Online Application Form",
        targetId: formTarget,
      });
    }
  }, []);

  useEffect(() => {
    if (!db) return;
    try {
      const portfolioRef = ref(db, "portfolio");
      const unsubscribe = onValue(
        portfolioRef,
        (snapshot) => {
          if (snapshot.exists()) {
            const val = snapshot.val();
            setData((prev) => ({
              ...prev,
              ...val,
              blogs: { ...prev.blogs, ...(val.blogs || {}) },
            }));
          }
        },
        () => {}
      );

      if (!sessionStorage.getItem("aj_visit_counted")) {
        sessionStorage.setItem("aj_visit_counted", "1");
        runTransaction(ref(db, "site_stats/visits"), (curr) => (curr || 0) + 1).catch(
          () => {}
        );
      }

      return () => unsubscribe();
    } catch {
      // Fallback to default data if offline
    }
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    setRoute(parseRoute(path));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const blogList = data.blogs?.list || defaultPortfolioData.blogs.list;

  if (route.type === "not-found") {
    return <NotFound404 onNavigate={(p) => navigateTo(p)} />;
  }

  if (route.type === "blog-list") {
    return (
      <div className="relative min-h-screen bg-[#030608] text-slate-100 overflow-x-hidden">
        <CyberScannerBackground domainLabel="amitjoshi.info.np" />
        <div className="relative z-10">
          <BlogEditorialPage
            blogs={blogList}
            onSelectBlog={(blog) => navigateTo(`/blog/${blog.slug || blog.id}`)}
            onNavigateHome={() => navigateTo("/")}
          />
        </div>
      </div>
    );
  }

  if (route.type === "blog-detail") {
    const matchedBlog = blogList.find(
      (b) => b.slug === route.slug || b.id === route.slug
    );
    if (!matchedBlog) {
      return <NotFound404 onNavigate={(p) => navigateTo(p)} />;
    }
    return (
      <div className="relative min-h-screen bg-[#030608] text-slate-100 overflow-x-hidden">
        <CyberScannerBackground domainLabel="amitjoshi.info.np" />
        <div className="relative z-10">
          <BlogReaderPage
            blog={matchedBlog}
            allBlogs={blogList}
            onNavigateBack={() => navigateTo("/blog")}
            onSelectBlog={(b) => navigateTo(`/blog/${b.slug || b.id}`)}
          />
        </div>
      </div>
    );
  }

  return (
    <>
      <PortalUnderConstruction domainLabel="amitjoshi.info.np" />
      <FormFillupModal
        isOpen={formModalState.isOpen}
        formTitle={formModalState.title}
        targetId={formModalState.targetId}
        onClose={() =>
          setFormModalState({ isOpen: false, title: "", targetId: "" })
        }
      />
    </>
  );
}
