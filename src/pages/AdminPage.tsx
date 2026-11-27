import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  CheckCircle2,
  Database,
  FileText,
  FolderGit2,
  Globe,
  GraduationCap,
  LayoutDashboard,
  Layers,
  LogIn,
  LogOut,
  Mail,
  Plus,
  Save,
  Search,
  Settings,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import {
  removeArticle,
  removeEducation,
  removeExperience,
  removeInquiry,
  removeProject,
  removeSkill,
  saveArticle,
  saveEducation,
  saveExperience,
  saveProject,
  saveSiteSettings,
  saveSkill,
  seedInitialFirestoreData,
  slugify,
  subscribeInquiries,
  updateInquiryStatus,
} from '../services/firebase/portfolioService';
import {
  ArticleItem,
  EducationItem,
  ExperienceItem,
  InquiryItem,
  InquiryStatus,
  ProjectCategory,
  ProjectItem,
  SiteSettings,
  SkillCategory,
  SkillItem,
} from '../types/portfolio';
import { SeoHead } from '../components/seo/SeoHead';

type AdminTab =
  | 'overview'
  | 'content'
  | 'projects'
  | 'blog'
  | 'education'
  | 'skills'
  | 'experience'
  | 'inquiries'
  | 'seo'
  | 'settings';

const NAV_ITEMS: Array<{ id: AdminTab; label: string; icon: React.ReactNode }> = [
  { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: 'content', label: 'Website Content', icon: <FileText className="w-4 h-4" /> },
  { id: 'projects', label: 'Projects', icon: <FolderGit2 className="w-4 h-4" /> },
  { id: 'blog', label: 'Blog Management', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'education', label: 'Education', icon: <GraduationCap className="w-4 h-4" /> },
  { id: 'skills', label: 'Skills', icon: <Layers className="w-4 h-4" /> },
  { id: 'experience', label: 'Experience', icon: <Briefcase className="w-4 h-4" /> },
  { id: 'inquiries', label: 'Contact Inquiries', icon: <Mail className="w-4 h-4" /> },
  { id: 'seo', label: 'SEO Settings', icon: <Search className="w-4 h-4" /> },
  { id: 'settings', label: 'Site Settings', icon: <Settings className="w-4 h-4" /> },
];

export function AdminPage() {
  const {
    settings,
    projects,
    articles,
    education,
    experience,
    skills,
    user,
    authReady,
    isAdmin,
    signInWithGoogle,
    signOut,
  } = usePortfolio();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Local editable state for settings/content/seo
  const [formSettings, setFormSettings] = useState<SiteSettings>(settings);
  useEffect(() => {
    setFormSettings(settings);
  }, [settings]);

  // Subscribe to inquiries only when verified admin
  useEffect(() => {
    if (!authReady || !isAdmin) return;
    const unsub = subscribeInquiries((items) => setInquiries(items));
    return () => unsub();
  }, [authReady, isAdmin]);

  // Project draft
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  // Article draft
  const [editingArticle, setEditingArticle] = useState<ArticleItem | null>(null);
  // Education draft
  const [editingEdu, setEditingEdu] = useState<EducationItem | null>(null);
  // Experience draft
  const [editingExp, setEditingExp] = useState<ExperienceItem | null>(null);
  // Skill draft
  const [editingSkill, setEditingSkill] = useState<SkillItem | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  if (!authReady) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#F7F9FC] dark:bg-slate-950">
        <div className="text-sm font-medium text-[#64748B]">Verifying session...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <SeoHead title="Admin Sign In | Amit Joshi" description="Portfolio management sign in." path="/admin/" />
        <div className="min-h-[75vh] bg-[#F7F9FC] dark:bg-slate-950 flex items-center justify-center px-4 py-16">
          <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-8 text-center space-y-5">
            <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mx-auto">
              <LogIn className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#172033] dark:text-white">
                Portfolio Admin Console
              </h1>
              <p className="text-sm text-[#64748B] dark:text-slate-400 mt-1.5">
                Sign in with your authorized Google account to manage website content, projects, articles, and contact inquiries.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
            >
              <LogIn className="w-4 h-4" />
              Sign in with Google
            </button>
          </div>
        </div>
      </>
    );
  }

  if (!isAdmin) {
    return (
      <>
        <SeoHead title="Access Restricted | Admin" description="Admin authorization required." path="/admin/" />
        <div className="min-h-[75vh] bg-[#F7F9FC] dark:bg-slate-950 flex items-center justify-center px-4 py-16">
          <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-[#172033] dark:text-white">
              Admin Access Required
            </h1>
            <p className="text-sm text-[#64748B] dark:text-slate-400">
              Signed in as <strong>{user.email}</strong>, which is not listed as an authorized administrator.
            </p>
            <button
              type="button"
              onClick={() => void signOut()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-slate-700 text-sm font-semibold"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </>
    );
  }

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await saveSiteSettings(formSettings);
      notify('Settings saved to Firestore.');
    } finally {
      setBusy(false);
    }
  };

  const handleSeed = async () => {
    setBusy(true);
    try {
      await seedInitialFirestoreData();
      notify('Default portfolio collections initialized in Firestore.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <SeoHead title="Admin Dashboard | Amit Joshi" description="CMS Dashboard for amitjoshi.info.np" path="/admin/" />

      <div className="min-h-screen bg-[#F7F9FC] dark:bg-slate-950 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          {/* Top Bar */}
          <div className="bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-[#64748B]">
                Portfolio Admin / <span className="text-[#2563EB] capitalize">{tab}</span>
              </div>
              <h1 className="text-xl font-bold text-[#172033] dark:text-white mt-0.5">
                Content Management Console
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-[#64748B] hidden sm:inline">{user.email}</span>
              <button
                type="button"
                onClick={handleSeed}
                disabled={busy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold hover:bg-blue-100 whitespace-nowrap"
              >
                <Database className="w-3.5 h-3.5" />
                Sync Default Data
              </button>
              <button
                type="button"
                onClick={() => void signOut()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E5E7EB] dark:border-slate-700 text-xs font-semibold whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          </div>

          {toast && (
            <div className="bg-emerald-50 border border-emerald-200 text-[#16A34A] px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              {toast}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Sidebar */}
            <aside className="lg:col-span-3 bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-3 space-y-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    tab === item.id
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#64748B] dark:text-slate-300 hover:bg-[#F7F9FC] dark:hover:bg-slate-800'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.id === 'inquiries' && inquiries.filter((i) => i.status === 'new').length > 0 && (
                    <span className="ml-auto px-1.5 py-0.5 rounded bg-blue-100 text-[#2563EB] text-[10px] font-mono tabular-nums">
                      {inquiries.filter((i) => i.status === 'new').length}
                    </span>
                  )}
                </button>
              ))}
            </aside>

            {/* Workspace */}
            <main className="lg:col-span-9 bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 space-y-6">
              {/* OVERVIEW */}
              {tab === 'overview' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-bold text-[#172033] dark:text-white">
                    Portfolio Inventory
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {[
                      { label: 'Projects', count: projects.length, target: 'projects' as AdminTab },
                      { label: 'Articles', count: articles.length, target: 'blog' as AdminTab },
                      { label: 'Skills', count: skills.length, target: 'skills' as AdminTab },
                      { label: 'Education', count: education.length, target: 'education' as AdminTab },
                      { label: 'Experience', count: experience.length, target: 'experience' as AdminTab },
                      { label: 'Inquiries', count: inquiries.length, target: 'inquiries' as AdminTab },
                    ].map((stat) => (
                      <button
                        key={stat.label}
                        type="button"
                        onClick={() => setTab(stat.target)}
                        className="text-left p-4 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 hover:border-[#2563EB]"
                      >
                        <div className="text-xs font-medium text-[#64748B]">{stat.label}</div>
                        <div className="text-2xl font-extrabold text-[#172033] dark:text-white tabular-nums mt-1">
                          {stat.count}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* WEBSITE CONTENT */}
              {tab === 'content' && (
                <form onSubmit={handleSaveSettings} className="space-y-4">
                  <h2 className="text-lg font-bold text-[#172033] dark:text-white">
                    Homepage & About Content
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">Owner Name</label>
                      <input
                        type="text"
                        value={formSettings.ownerName}
                        onChange={(e) => setFormSettings({ ...formSettings, ownerName: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Tagline</label>
                      <input
                        type="text"
                        value={formSettings.tagline}
                        onChange={(e) => setFormSettings({ ...formSettings, tagline: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold mb-1">Role Summary</label>
                      <input
                        type="text"
                        value={formSettings.roleSummary}
                        onChange={(e) => setFormSettings({ ...formSettings, roleSummary: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold mb-1">Hero Description</label>
                      <textarea
                        rows={3}
                        value={formSettings.heroDescription}
                        onChange={(e) => setFormSettings({ ...formSettings, heroDescription: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold mb-1">About Summary (Homepage)</label>
                      <textarea
                        rows={3}
                        value={formSettings.aboutSummary}
                        onChange={(e) => setFormSettings({ ...formSettings, aboutSummary: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold mb-1">Full About Story (/about/)</label>
                      <textarea
                        rows={5}
                        value={formSettings.aboutStory}
                        onChange={(e) => setFormSettings({ ...formSettings, aboutStory: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Verified Profile Photo URL (optional)</label>
                      <input
                        type="url"
                        placeholder="https://..."
                        value={formSettings.profileImageUrl}
                        onChange={(e) => setFormSettings({ ...formSettings, profileImageUrl: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Photo Studio URL</label>
                      <input
                        type="url"
                        value={formSettings.photoStudioUrl}
                        onChange={(e) => setFormSettings({ ...formSettings, photoStudioUrl: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-sm font-semibold"
                  >
                    <Save className="w-4 h-4" />
                    Save Content
                  </button>
                </form>
              )}

              {/* PROJECTS */}
              {tab === 'projects' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#172033] dark:text-white">Projects</h2>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingProject({
                          id: `proj-${Date.now()}`,
                          title: '',
                          slug: '',
                          category: 'Web Development',
                          summary: '',
                          description: '',
                          techStack: [],
                          liveUrl: '',
                          repoUrl: '',
                          imageUrl: '',
                          featured: false,
                          published: true,
                          order: projects.length + 1,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold"
                    >
                      <Plus className="w-4 h-4" />
                      New Project
                    </button>
                  </div>

                  {editingProject && (
                    <div className="p-4 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Project Title"
                          value={editingProject.title}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              title: e.target.value,
                              slug: slugify(e.target.value),
                            })
                          }
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        />
                        <select
                          value={editingProject.category}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              category: e.target.value as ProjectCategory,
                            })
                          }
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        >
                          <option value="Web Development">Web Development</option>
                          <option value="Creative Projects">Creative Projects</option>
                          <option value="Digital Tools">Digital Tools</option>
                          <option value="Experiments">Experiments</option>
                        </select>
                        <input
                          type="text"
                          placeholder="Live URL (or /tools/...)"
                          value={editingProject.liveUrl}
                          onChange={(e) => setEditingProject({ ...editingProject, liveUrl: e.target.value })}
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Tech Stack (comma separated)"
                          value={editingProject.techStack.join(', ')}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              techStack: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                            })
                          }
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        />
                      </div>
                      <input
                        type="text"
                        placeholder="Short Summary"
                        value={editingProject.summary}
                        onChange={(e) => setEditingProject({ ...editingProject, summary: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                      />
                      <textarea
                        rows={3}
                        placeholder="Detailed Description"
                        value={editingProject.description}
                        onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                      />
                      <div className="flex flex-wrap items-center gap-4 text-xs">
                        <label className="inline-flex items-center gap-1.5">
                          <input
                            type="checkbox"
                            checked={editingProject.featured}
                            onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked })}
                          />
                          Featured on Homepage
                        </label>
                        <label className="inline-flex items-center gap-1.5">
                          <input
                            type="checkbox"
                            checked={editingProject.published}
                            onChange={(e) => setEditingProject({ ...editingProject, published: e.target.checked })}
                          />
                          Published
                        </label>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await saveProject(editingProject);
                            setEditingProject(null);
                            notify('Project saved.');
                          }}
                          className="px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-semibold"
                        >
                          Save Project
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingProject(null)}
                          className="px-4 py-2 rounded-lg border border-[#E5E7EB] text-xs font-semibold"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="divide-y divide-[#E5E7EB] dark:divide-slate-800 border border-[#E5E7EB] dark:border-slate-800 rounded-xl">
                    {projects.map((p) => (
                      <div key={p.id} className="p-4 flex items-center justify-between gap-4">
                        <div>
                          <div className="text-sm font-bold text-[#172033] dark:text-white">{p.title}</div>
                          <div className="text-xs text-[#64748B]">
                            {p.category} • {p.published ? 'Published' : 'Draft'}
                            {p.featured ? ' • Featured' : ''}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingProject(p)}
                            className="text-xs font-semibold text-[#2563EB] hover:underline"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await removeProject(p.id);
                              notify('Project deleted.');
                            }}
                            className="p-1 text-red-500"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* BLOG MANAGEMENT */}
              {tab === 'blog' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#172033] dark:text-white">
                      Blog Articles
                    </h2>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingArticle({
                          id: `art-${Date.now()}`,
                          title: '',
                          slug: '',
                          category: 'Web Development',
                          tags: [],
                          excerpt: '',
                          content: '',
                          coverImageUrl: '',
                          authorName: formSettings.ownerName || 'Amit Joshi',
                          readingMinutes: 3,
                          published: true,
                          publishedDate: new Date().toISOString().slice(0, 10),
                          updatedDate: new Date().toISOString().slice(0, 10),
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold"
                    >
                      <Plus className="w-4 h-4" />
                      New Article
                    </button>
                  </div>

                  {editingArticle && (
                    <div className="p-4 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Article Title"
                          value={editingArticle.title}
                          onChange={(e) =>
                            setEditingArticle({
                              ...editingArticle,
                              title: e.target.value,
                              slug: slugify(e.target.value),
                            })
                          }
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Category"
                          value={editingArticle.category}
                          onChange={(e) => setEditingArticle({ ...editingArticle, category: e.target.value })}
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Tags (comma separated)"
                          value={editingArticle.tags.join(', ')}
                          onChange={(e) =>
                            setEditingArticle({
                              ...editingArticle,
                              tags: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                            })
                          }
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        />
                        <input
                          type="url"
                          placeholder="Cover Image URL (optional)"
                          value={editingArticle.coverImageUrl}
                          onChange={(e) => setEditingArticle({ ...editingArticle, coverImageUrl: e.target.value })}
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        />
                      </div>
                      <input
                        type="text"
                        placeholder="Excerpt"
                        value={editingArticle.excerpt}
                        onChange={(e) => setEditingArticle({ ...editingArticle, excerpt: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                      />
                      <textarea
                        rows={7}
                        placeholder="Full article body"
                        value={editingArticle.content}
                        onChange={(e) => setEditingArticle({ ...editingArticle, content: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                      />
                      <label className="inline-flex items-center gap-1.5 text-xs">
                        <input
                          type="checkbox"
                          checked={editingArticle.published}
                          onChange={(e) => setEditingArticle({ ...editingArticle, published: e.target.checked })}
                        />
                        Published publicly
                      </label>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await saveArticle(editingArticle);
                            setEditingArticle(null);
                            notify('Article saved.');
                          }}
                          className="px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-semibold"
                        >
                          Save Article
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingArticle(null)}
                          className="px-4 py-2 rounded-lg border border-[#E5E7EB] text-xs font-semibold"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="divide-y divide-[#E5E7EB] dark:divide-slate-800 border border-[#E5E7EB] dark:border-slate-800 rounded-xl">
                    {articles.map((a) => (
                      <div key={a.id} className="p-4 flex items-center justify-between gap-4">
                        <div>
                          <div className="text-sm font-bold text-[#172033] dark:text-white">{a.title}</div>
                          <div className="text-xs text-[#64748B]">
                            {a.category} • {a.publishedDate} • {a.published ? 'Published' : 'Draft'}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingArticle(a)}
                            className="text-xs font-semibold text-[#2563EB] hover:underline"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await removeArticle(a.id);
                              notify('Article deleted.');
                            }}
                            className="p-1 text-red-500"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* EDUCATION */}
              {tab === 'education' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#172033] dark:text-white">Education</h2>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingEdu({
                          id: `edu-${Date.now()}`,
                          institution: '',
                          program: '',
                          period: '',
                          location: '',
                          description: '',
                          order: education.length + 1,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold"
                    >
                      <Plus className="w-4 h-4" />
                      Add Education
                    </button>
                  </div>

                  {editingEdu && (
                    <div className="p-4 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Program / Degree"
                          value={editingEdu.program}
                          onChange={(e) => setEditingEdu({ ...editingEdu, program: e.target.value })}
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Institution"
                          value={editingEdu.institution}
                          onChange={(e) => setEditingEdu({ ...editingEdu, institution: e.target.value })}
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Period"
                          value={editingEdu.period}
                          onChange={(e) => setEditingEdu({ ...editingEdu, period: e.target.value })}
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Location"
                          value={editingEdu.location}
                          onChange={(e) => setEditingEdu({ ...editingEdu, location: e.target.value })}
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        />
                      </div>
                      <textarea
                        rows={2}
                        placeholder="Description"
                        value={editingEdu.description}
                        onChange={(e) => setEditingEdu({ ...editingEdu, description: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await saveEducation(editingEdu);
                            setEditingEdu(null);
                            notify('Education entry saved.');
                          }}
                          className="px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-semibold"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingEdu(null)}
                          className="px-4 py-2 rounded-lg border border-[#E5E7EB] text-xs font-semibold"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="divide-y divide-[#E5E7EB] dark:divide-slate-800 border border-[#E5E7EB] rounded-xl">
                    {education.map((edu) => (
                      <div key={edu.id} className="p-4 flex items-center justify-between gap-4">
                        <div>
                          <div className="text-sm font-bold">{edu.program}</div>
                          <div className="text-xs text-[#64748B]">
                            {edu.institution} • {edu.period}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingEdu(edu)}
                            className="text-xs font-semibold text-[#2563EB]"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await removeEducation(edu.id);
                              notify('Removed.');
                            }}
                            className="p-1 text-red-500"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SKILLS */}
              {tab === 'skills' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#172033] dark:text-white">Skills</h2>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingSkill({
                          id: `skill-${Date.now()}`,
                          name: '',
                          category: 'Website Development',
                          level: 'Core',
                          order: skills.length + 1,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold"
                    >
                      <Plus className="w-4 h-4" />
                      Add Skill
                    </button>
                  </div>

                  {editingSkill && (
                    <div className="p-4 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          placeholder="Skill Name"
                          value={editingSkill.name}
                          onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        />
                        <select
                          value={editingSkill.category}
                          onChange={(e) =>
                            setEditingSkill({
                              ...editingSkill,
                              category: e.target.value as SkillCategory,
                            })
                          }
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        >
                          <option value="Website Development">Website Development</option>
                          <option value="Tools & Technologies">Tools & Technologies</option>
                          <option value="Digital Creativity">Digital Creativity</option>
                        </select>
                        <input
                          type="text"
                          placeholder="Tag (e.g. Core, Platform)"
                          value={editingSkill.level}
                          onChange={(e) => setEditingSkill({ ...editingSkill, level: e.target.value })}
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await saveSkill(editingSkill);
                            setEditingSkill(null);
                            notify('Skill saved.');
                          }}
                          className="px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-semibold"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingSkill(null)}
                          className="px-4 py-2 rounded-lg border border-[#E5E7EB] text-xs font-semibold"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="divide-y divide-[#E5E7EB] dark:divide-slate-800 border border-[#E5E7EB] rounded-xl">
                    {skills.map((sk) => (
                      <div key={sk.id} className="p-3.5 flex items-center justify-between gap-4">
                        <div>
                          <div className="text-sm font-bold">{sk.name}</div>
                          <div className="text-xs text-[#64748B]">
                            {sk.category} {sk.level ? `• ${sk.level}` : ''}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingSkill(sk)}
                            className="text-xs font-semibold text-[#2563EB]"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await removeSkill(sk.id);
                              notify('Skill removed.');
                            }}
                            className="p-1 text-red-500"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* EXPERIENCE */}
              {tab === 'experience' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#172033] dark:text-white">Experience</h2>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingExp({
                          id: `exp-${Date.now()}`,
                          role: '',
                          organization: '',
                          period: '',
                          type: '',
                          description: '',
                          order: experience.length + 1,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold"
                    >
                      <Plus className="w-4 h-4" />
                      Add Experience
                    </button>
                  </div>

                  {editingExp && (
                    <div className="p-4 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Role Title"
                          value={editingExp.role}
                          onChange={(e) => setEditingExp({ ...editingExp, role: e.target.value })}
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Organization"
                          value={editingExp.organization}
                          onChange={(e) => setEditingExp({ ...editingExp, organization: e.target.value })}
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Period"
                          value={editingExp.period}
                          onChange={(e) => setEditingExp({ ...editingExp, period: e.target.value })}
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Type (e.g. Internship, Project)"
                          value={editingExp.type}
                          onChange={(e) => setEditingExp({ ...editingExp, type: e.target.value })}
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                        />
                      </div>
                      <textarea
                        rows={3}
                        placeholder="Description"
                        value={editingExp.description}
                        onChange={(e) => setEditingExp({ ...editingExp, description: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-sm"
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await saveExperience(editingExp);
                            setEditingExp(null);
                            notify('Experience saved.');
                          }}
                          className="px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-semibold"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingExp(null)}
                          className="px-4 py-2 rounded-lg border border-[#E5E7EB] text-xs font-semibold"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="divide-y divide-[#E5E7EB] dark:divide-slate-800 border border-[#E5E7EB] rounded-xl">
                    {experience.map((exp) => (
                      <div key={exp.id} className="p-4 flex items-center justify-between gap-4">
                        <div>
                          <div className="text-sm font-bold">{exp.role}</div>
                          <div className="text-xs text-[#64748B]">
                            {exp.organization} • {exp.period}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingExp(exp)}
                            className="text-xs font-semibold text-[#2563EB]"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await removeExperience(exp.id);
                              notify('Removed.');
                            }}
                            className="p-1 text-red-500"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CONTACT INQUIRIES */}
              {tab === 'inquiries' && (
                <div className="space-y-4">
                  <h2 className="text-lg font-bold text-[#172033] dark:text-white">
                    Contact Inquiries
                  </h2>
                  {inquiries.length === 0 ? (
                    <p className="text-sm text-[#64748B] bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] rounded-xl p-6">
                      No contact inquiries submitted yet.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {inquiries.map((inq) => (
                        <div
                          key={inq.id}
                          className="p-4 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="text-sm font-bold text-[#172033] dark:text-white">
                                {inq.subject}
                              </span>
                              <div className="text-xs text-[#64748B]">
                                {inq.name} ({inq.email})
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <select
                                value={inq.status}
                                onChange={(e) =>
                                  void updateInquiryStatus(
                                    inq.id,
                                    e.target.value as InquiryStatus,
                                    inq.adminNote || ''
                                  ).then(() => notify('Inquiry status updated.'))
                                }
                                className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-xs font-semibold"
                              >
                                <option value="new">New</option>
                                <option value="reviewed">Reviewed</option>
                                <option value="archived">Archived</option>
                              </select>
                              <button
                                type="button"
                                onClick={async () => {
                                  await removeInquiry(inq.id);
                                  notify('Inquiry deleted.');
                                }}
                                className="p-1 text-red-500"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          <p className="text-sm text-[#172033] dark:text-slate-300 whitespace-pre-line">
                            {inq.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* SEO SETTINGS */}
              {tab === 'seo' && (
                <form onSubmit={handleSaveSettings} className="space-y-4">
                  <h2 className="text-lg font-bold text-[#172033] dark:text-white flex items-center gap-2">
                    <Globe className="w-5 h-5 text-[#2563EB]" />
                    SEO Metadata Settings
                  </h2>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Homepage SEO Title</label>
                    <input
                      type="text"
                      maxLength={120}
                      value={formSettings.seoTitle}
                      onChange={(e) => setFormSettings({ ...formSettings, seoTitle: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Homepage Meta Description</label>
                    <textarea
                      rows={3}
                      maxLength={300}
                      value={formSettings.seoDescription}
                      onChange={(e) =>
                        setFormSettings({ ...formSettings, seoDescription: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Keywords</label>
                    <input
                      type="text"
                      maxLength={400}
                      value={formSettings.seoKeywords}
                      onChange={(e) => setFormSettings({ ...formSettings, seoKeywords: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-sm font-semibold"
                  >
                    <Save className="w-4 h-4" />
                    Save SEO Settings
                  </button>
                </form>
              )}

              {/* SITE SETTINGS */}
              {tab === 'settings' && (
                <form onSubmit={handleSaveSettings} className="space-y-4">
                  <h2 className="text-lg font-bold text-[#172033] dark:text-white">
                    Contact & Social Links
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">Contact Email</label>
                      <input
                        type="email"
                        value={formSettings.contactEmail}
                        onChange={(e) =>
                          setFormSettings({ ...formSettings, contactEmail: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Location</label>
                      <input
                        type="text"
                        value={formSettings.location}
                        onChange={(e) => setFormSettings({ ...formSettings, location: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">LinkedIn URL</label>
                      <input
                        type="url"
                        value={formSettings.linkedinUrl}
                        onChange={(e) =>
                          setFormSettings({ ...formSettings, linkedinUrl: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">GitHub URL</label>
                      <input
                        type="url"
                        value={formSettings.githubUrl}
                        onChange={(e) =>
                          setFormSettings({ ...formSettings, githubUrl: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Facebook URL</label>
                      <input
                        type="url"
                        value={formSettings.facebookUrl}
                        onChange={(e) =>
                          setFormSettings({ ...formSettings, facebookUrl: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Instagram URL</label>
                      <input
                        type="url"
                        value={formSettings.instagramUrl}
                        onChange={(e) =>
                          setFormSettings({ ...formSettings, instagramUrl: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] text-sm"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-sm font-semibold"
                  >
                    <Save className="w-4 h-4" />
                    Save Site Settings
                  </button>
                </form>
              )}
            </main>
          </div>
        </div>
      </div>
    </>
  );
}
