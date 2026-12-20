import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import {
  Activity, ArrowDownLeft, ArrowUpRight, BadgeCheck, Bell, Blocks, BriefcaseBusiness,
  Building2, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Command,
  CreditCard, Database, Download, Ellipsis, Eye, FileChartColumnIncreasing, Filter, Globe2, Headphones,
  LayoutDashboard, LockKeyhole, Menu, MessageSquareText, MoreHorizontal, Package, Pencil,
  Moon, Plus, Search, Settings, Shield, ShieldCheck, Sparkles, Sun, Target, TrendingUp, Users, Wallet, X,
  type LucideIcon,
} from 'lucide-react'
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ComposedChart, Legend, Line, LineChart,
  Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'

type Page = 'Dashboard' | 'Company Overview' | 'Users & Clients' | 'Projects Management' | 'Finance & Revenue' | 'Products & Services' | 'AI & Technology' | 'Web3 & Blockchain' | 'Cybersecurity' | 'Digital Marketing' | 'Reports & Analytics' | 'Notifications' | 'Settings' | 'Help & Support'
type Client = { id: string; name: string; company: string; email: string; phone: string; status: 'Active' | 'Lead' | 'Inactive'; joined: string; initials: string; color: string }
type Project = { id: string; name: string; client: string; category: string; status: 'In progress' | 'Review' | 'Planning' | 'Completed'; progress: number; due: string; budget: number }
type Product = { id: string; name: string; description: string; category: string; price: number; status: 'Available' | 'In development' | 'Paused'; image: string }
type Transaction = { id: string; description: string; date: string; type: 'Income' | 'Expense'; category: string; amount: number; status: 'Paid' | 'Pending' | 'Overdue' }
type ActivityItem = { id: string; title: string; detail: string; time: string; icon: string; color: string }
type ModalState = { kind: 'client' | 'project' | 'product' | 'transaction'; id?: string } | null
type ThemeMode = 'dark' | 'light'
type ThemeContextValue = { theme: ThemeMode; setTheme: (theme: ThemeMode) => void; toggleTheme: () => void }

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const savedTheme = localStorage.getItem('technova-theme') === 'light' ? 'light' : 'dark'
    document.documentElement.dataset.theme = savedTheme
    return savedTheme
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('technova-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(current => current === 'dark' ? 'light' : 'dark')

  return <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>{children}</ThemeContext.Provider>
}

function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within ThemeProvider')
  return context
}

const pages: { name: Page; icon: LucideIcon; group: string }[] = [
  { name: 'Dashboard', icon: LayoutDashboard, group: 'WORKSPACE' },
  { name: 'Company Overview', icon: Building2, group: 'WORKSPACE' },
  { name: 'Users & Clients', icon: Users, group: 'WORKSPACE' },
  { name: 'Projects Management', icon: BriefcaseBusiness, group: 'WORKSPACE' },
  { name: 'Finance & Revenue', icon: Wallet, group: 'WORKSPACE' },
  { name: 'Products & Services', icon: Package, group: 'BUSINESS' },
  { name: 'AI & Technology', icon: Sparkles, group: 'BUSINESS' },
  { name: 'Web3 & Blockchain', icon: Blocks, group: 'BUSINESS' },
  { name: 'Cybersecurity', icon: Shield, group: 'BUSINESS' },
  { name: 'Digital Marketing', icon: Target, group: 'BUSINESS' },
  { name: 'Reports & Analytics', icon: FileChartColumnIncreasing, group: 'INSIGHTS' },
  { name: 'Notifications', icon: Bell, group: 'INSIGHTS' },
  { name: 'Settings', icon: Settings, group: 'PREFERENCES' },
  { name: 'Help & Support', icon: CircleHelp, group: 'PREFERENCES' },
]

const seedClients: Client[] = [
  { id: 'c1', name: 'Amara Okafor', company: 'Northstar Ventures', email: 'amara@northstar.ng', phone: '+234 803 412 7901', status: 'Active', joined: '2025-11-18', initials: 'AO', color: 'mint' },
  { id: 'c2', name: 'Chidi Eze', company: 'Meridian Health', email: 'chidi@meridian.health', phone: '+234 806 225 4109', status: 'Active', joined: '2025-11-14', initials: 'CE', color: 'blue' },
  { id: 'c3', name: 'Tomi Adeyemi', company: 'Loom & Line', email: 'tomi@loomandline.com', phone: '+234 809 661 0832', status: 'Lead', joined: '2025-11-09', initials: 'TA', color: 'orange' },
  { id: 'c4', name: 'Ibrahim Musa', company: 'Kora Logistics', email: 'ibrahim@kora.africa', phone: '+234 701 338 9920', status: 'Active', joined: '2025-10-28', initials: 'IM', color: 'violet' },
  { id: 'c5', name: 'Zara Bello', company: 'Aster Education', email: 'zara@aster.school', phone: '+234 812 049 3001', status: 'Inactive', joined: '2025-10-21', initials: 'ZB', color: 'pink' },
]
const seedProjects: Project[] = [
  { id: 'p1', name: 'Meridian patient portal', client: 'Meridian Health', category: 'AI & Technology', status: 'In progress', progress: 74, due: '2026-01-21', budget: 12800000 },
  { id: 'p2', name: 'Kora supply-chain ledger', client: 'Kora Logistics', category: 'Web3 & Blockchain', status: 'Review', progress: 91, due: '2026-01-12', budget: 9600000 },
  { id: 'p3', name: 'Northstar security audit', client: 'Northstar Ventures', category: 'Cybersecurity', status: 'In progress', progress: 52, due: '2026-02-04', budget: 5400000 },
  { id: 'p4', name: 'Loom seasonal storefront', client: 'Loom & Line', category: 'Digital Marketing', status: 'Planning', progress: 18, due: '2026-02-15', budget: 3900000 },
  { id: 'p5', name: 'Aster learning platform', client: 'Aster Education', category: 'AI & Technology', status: 'Completed', progress: 100, due: '2025-12-02', budget: 7200000 },
]
const seedProducts: Product[] = [
  { id: 's1', name: 'Nexa Intelligence Suite', description: 'Custom AI assistants and workflow automation for growing teams.', category: 'Artificial Intelligence', price: 2500000, status: 'Available', image: 'photo-1677442136019-21780ecad995' },
  { id: 's2', name: 'Fortress Security Audit', description: 'End-to-end infrastructure assessment and remediation plan.', category: 'Cybersecurity', price: 1800000, status: 'Available', image: 'photo-1550751827-4bd374c3f58b' },
  { id: 's3', name: 'Chainway Web3 Studio', description: 'Smart contract engineering and blockchain product strategy.', category: 'Web3 & Blockchain', price: 4200000, status: 'In development', image: 'photo-1639762681485-074b7f938ba0' },
  { id: 's4', name: 'Orbit Commerce Growth', description: 'International e-commerce, performance marketing and analytics.', category: 'Digital Marketing', price: 1200000, status: 'Available', image: 'photo-1460925895917-afdab827c52f' },
]
const seedTransactions: Transaction[] = [
  { id: 't1', description: 'Meridian Health · Portal milestone', date: '2025-12-16', type: 'Income', category: 'Project payment', amount: 3200000, status: 'Paid' },
  { id: 't2', description: 'Cloud infrastructure · Q4', date: '2025-12-14', type: 'Expense', category: 'Operations', amount: 485000, status: 'Paid' },
  { id: 't3', description: 'Kora Logistics · Discovery', date: '2025-12-12', type: 'Income', category: 'Consulting', amount: 1250000, status: 'Pending' },
  { id: 't4', description: 'Design systems subscription', date: '2025-12-10', type: 'Expense', category: 'Software', amount: 92000, status: 'Paid' },
  { id: 't5', description: 'Northstar Ventures · Retainer', date: '2025-12-08', type: 'Income', category: 'Retainer', amount: 980000, status: 'Overdue' },
]
const seedActivity: ActivityItem[] = [
  { id: 'a1', title: 'Milestone completed', detail: 'Patient portal · Meridian Health', time: '12 min ago', icon: 'check', color: 'green' },
  { id: 'a2', title: 'New client onboarded', detail: 'Tomi Adeyemi · Loom & Line', time: '1 hr ago', icon: 'user', color: 'blue' },
  { id: 'a3', title: 'Invoice payment received', detail: '₦3,200,000 · Meridian Health', time: '3 hrs ago', icon: 'wallet', color: 'violet' },
  { id: 'a4', title: 'Security review scheduled', detail: 'Northstar Ventures · Jan 08', time: 'Yesterday', icon: 'shield', color: 'orange' },
]
const revenueData = [
  { month: 'Jul', revenue: 7.2, expenses: 3.8 }, { month: 'Aug', revenue: 8.6, expenses: 4.1 },
  { month: 'Sep', revenue: 7.9, expenses: 4.6 }, { month: 'Oct', revenue: 10.8, expenses: 4.4 },
  { month: 'Nov', revenue: 11.6, expenses: 5.2 }, { month: 'Dec', revenue: 14.2, expenses: 5.4 },
]
const projectData = [{ name: 'Jul', done: 3, active: 5 }, { name: 'Aug', done: 4, active: 6 }, { name: 'Sep', done: 5, active: 4 }, { name: 'Oct', done: 4, active: 7 }, { name: 'Nov', done: 6, active: 6 }, { name: 'Dec', done: 7, active: 8 }]
const channelData = [{ name: 'AI & Technology', value: 38 }, { name: 'Cybersecurity', value: 26 }, { name: 'Web3', value: 21 }, { name: 'Marketing', value: 15 }]
const chartColors = ['#b2f3d9', '#77a9f6', '#d2a7ff', '#ffbc87']
const money = (value: number) => `₦${new Intl.NumberFormat('en-NG', { maximumFractionDigits: 0 }).format(value)}`
const shortMoney = (value: number) => value >= 1_000_000 ? `₦${(value / 1_000_000).toFixed(value % 1_000_000 === 0 ? 0 : 1)}m` : `₦${Math.round(value / 1_000)}k`
const makeId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`

function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try { const saved = localStorage.getItem(key); return saved ? JSON.parse(saved) as T : initial }
    catch { return initial }
  })
  useEffect(() => { localStorage.setItem(key, JSON.stringify(value)) }, [key, value])
  return [value, setValue] as const
}

function App() {
  const { theme, toggleTheme } = useTheme()
  const [page, setPage] = useState<Page>('Dashboard')
  const [clients, setClients] = useStored('technova-clients', seedClients)
  const [projects, setProjects] = useStored('technova-projects', seedProjects)
  const [products, setProducts] = useStored('technova-products', seedProducts)
  const [transactions, setTransactions] = useStored('technova-transactions', seedTransactions)
  const [activity, setActivity] = useStored('technova-activity', seedActivity)
  const [modal, setModal] = useState<ModalState>(null)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All status')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('technova-demo-session') === 'active')
  const [period, setPeriod] = useState('Last 6 months')
  const [toast, setToast] = useState('')

  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(''), 2800) }
  const goTo = (next: Page) => { setPage(next); setQuery(''); setMobileOpen(false) }
  const addActivity = (title: string, detail: string) => setActivity(current => [{ id: makeId(), title, detail, time: 'Just now', icon: 'check', color: 'green' }, ...current].slice(0, 7))
  const signIn = () => { sessionStorage.setItem('technova-demo-session', 'active'); setAuthed(true) }
  const signOut = () => { sessionStorage.removeItem('technova-demo-session'); setAuthed(false) }

  const filteredClients = useMemo(() => clients.filter(client => {
    const matchesText = `${client.name} ${client.company} ${client.email}`.toLowerCase().includes(query.toLowerCase())
    return matchesText && (statusFilter === 'All status' || client.status === statusFilter)
  }), [clients, query, statusFilter])
  const filteredProjects = useMemo(() => projects.filter(project => `${project.name} ${project.client} ${project.category}`.toLowerCase().includes(query.toLowerCase())), [projects, query])
  const filteredTransactions = useMemo(() => transactions.filter(item => `${item.description} ${item.category} ${item.status}`.toLowerCase().includes(query.toLowerCase())), [transactions, query])

  const openModal = (kind: NonNullable<ModalState>['kind'], id?: string) => setModal({ kind, id })
  const deleteRecord = (kind: 'client' | 'project' | 'product' | 'transaction', id: string) => {
    const names = { client: 'client', project: 'project', product: 'service', transaction: 'transaction' }
    if (!window.confirm(`Delete this ${names[kind]}? This action cannot be undone.`)) return
    if (kind === 'client') setClients(list => list.filter(item => item.id !== id))
    if (kind === 'project') setProjects(list => list.filter(item => item.id !== id))
    if (kind === 'product') setProducts(list => list.filter(item => item.id !== id))
    if (kind === 'transaction') setTransactions(list => list.filter(item => item.id !== id))
    notify(`${names[kind][0].toUpperCase()}${names[kind].slice(1)} deleted`)
  }
  const saveRecord = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!modal) return
    const data = new FormData(event.currentTarget)
    const value = (name: string) => String(data.get(name) || '').trim()
    const id = modal.id || makeId()
    if (modal.kind === 'client') {
      const name = value('name')
      const next: Client = { id, name, company: value('company'), email: value('email'), phone: value('phone'), status: value('status') as Client['status'], joined: modal.id ? clients.find(item => item.id === id)?.joined || new Date().toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10), initials: name.split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase(), color: ['mint', 'blue', 'orange', 'violet', 'pink'][clients.length % 5] }
      setClients(list => modal.id ? list.map(item => item.id === id ? next : item) : [next, ...list]); addActivity(modal.id ? 'Client profile updated' : 'New client added', `${name} · ${value('company')}`)
    }
    if (modal.kind === 'project') {
      const next: Project = { id, name: value('name'), client: value('client'), category: value('category'), status: value('status') as Project['status'], progress: Number(value('progress')), due: value('due'), budget: Number(value('budget')) }
      setProjects(list => modal.id ? list.map(item => item.id === id ? next : item) : [next, ...list]); addActivity(modal.id ? 'Project updated' : 'New project created', next.name)
    }
    if (modal.kind === 'product') {
      const next: Product = { id, name: value('name'), description: value('description'), category: value('category'), price: Number(value('price')), status: value('status') as Product['status'], image: value('image') || 'photo-1519389950473-47ba0277781c' }
      setProducts(list => modal.id ? list.map(item => item.id === id ? next : item) : [next, ...list]); addActivity(modal.id ? 'Service updated' : 'New service added', next.name)
    }
    if (modal.kind === 'transaction') {
      const next: Transaction = { id, description: value('description'), date: value('date'), type: value('type') as Transaction['type'], category: value('category'), amount: Number(value('amount')), status: value('status') as Transaction['status'] }
      setTransactions(list => modal.id ? list.map(item => item.id === id ? next : item) : [next, ...list]); addActivity('Transaction recorded', next.description)
    }
    setModal(null); notify(modal.id ? 'Changes saved' : 'Record added')
  }

  if (!authed) return <AccessGate onEnter={signIn} theme={theme} onToggleTheme={toggleTheme} />

  return (
    <div className={`app-shell ${collapsed ? 'sidebar-collapsed' : ''}`}>
      {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark"><span>P</span><i /></div>
          {!collapsed && <div className="brand-copy"><strong>PreExchange<span>.</span></strong><small>ADMIN CONSOLE</small></div>}
          <button className="icon-button collapse-button" aria-label="Collapse sidebar" onClick={() => setCollapsed(value => !value)}><ChevronLeft size={16} /></button>
          <button className="icon-button mobile-close" aria-label="Close menu" onClick={() => setMobileOpen(false)}><X size={18} /></button>
        </div>
        <div className="workspace-switch"><div className="workspace-symbol">PX</div>{!collapsed && <><div className="workspace-label"><span>Workspace</span><strong>PreExchange</strong></div><ChevronDown size={14} /></>}</div>
        <nav className="main-nav" aria-label="Main navigation">
          {['WORKSPACE', 'BUSINESS', 'INSIGHTS', 'PREFERENCES'].map(group => <div className="nav-group" key={group}>
            {!collapsed && <div className="nav-heading">{group}</div>}
            {pages.filter(item => item.group === group).map(item => <button key={item.name} title={collapsed ? item.name : undefined} className={`nav-item ${page === item.name ? 'active' : ''}`} onClick={() => goTo(item.name)}><item.icon size={17} strokeWidth={1.8} /><span>{item.name}</span>{item.name === 'Notifications' && <b className="nav-count">3</b>}</button>)}
          </div>)}
        </nav>
        {!collapsed && <div className="sidebar-bottom">
          <div className="plan-card"><div className="plan-top"><span className="plan-icon"><Sparkles size={15} /></span><span className="live-dot" /></div><strong>Demo workspace</strong><p>Sample records only. Your data stays in this browser.</p><button onClick={() => goTo('Settings')}>Workspace settings <ArrowUpRight size={13} /></button></div>
          <button className="profile-row" onClick={() => goTo('Settings')}><div className="avatar avatar-teal">AD</div><div className="profile-copy"><strong>Admin Demo</strong><span>Workspace owner</span></div><MoreHorizontal size={17} /></button>
        </div>}
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div className="topbar-left"><button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Menu size={19} /></button><div className="breadcrumb"><span>PreExchange workspace</span><ChevronRight size={14} /><strong>{page}</strong></div></div>
          <div className="topbar-actions"><div className="command-search"><Search size={15} /><input aria-label="Search current page" placeholder="Search anything..." value={query} onChange={event => setQuery(event.target.value)} /><kbd>⌘ K</kbd></div><span className="top-divider" /><ThemeToggle theme={theme} onToggle={toggleTheme} /><button className="icon-button notification-button" aria-label="Notifications" onClick={() => goTo('Notifications')}><Bell size={17} /><i /></button><button className="top-avatar" title="Sign out" onClick={signOut}>AD</button></div>
        </header>
        <div className="content-wrap">
          <div className="page-eyebrow"><span className="eyebrow-pulse" /> DEMO WORKSPACE <span className="eyebrow-dot">·</span> SAMPLE PERIOD: DECEMBER 2025</div>
          <PageContent page={page} clients={clients} projects={projects} products={products} transactions={transactions} activity={activity} filteredClients={filteredClients} filteredProjects={filteredProjects} filteredTransactions={filteredTransactions} query={query} statusFilter={statusFilter} setStatusFilter={setStatusFilter} setQuery={setQuery} onNavigate={goTo} onAdd={openModal} onDelete={deleteRecord} onPeriod={setPeriod} period={period} onNotify={notify} onReset={() => { if (window.confirm('Reset all local demo records to the original sample data?')) { setClients(seedClients); setProjects(seedProjects); setProducts(seedProducts); setTransactions(seedTransactions); setActivity(seedActivity); notify('Demo data restored') } }} />
          <footer className="page-footer"><span>© 2026 PreExchange</span><span><span className="footer-status" /> All systems operational</span><button onClick={() => goTo('Help & Support')}>Support center <ArrowUpRight size={12} /></button></footer>
        </div>
      </main>
      {modal && <RecordModal modal={modal} clients={clients} projects={projects} products={products} transactions={transactions} onClose={() => setModal(null)} onSave={saveRecord} />}
      {toast && <div className="toast"><span><Check size={14} /></span>{toast}</div>}
    </div>
  )
}

function AccessGate({ onEnter, theme, onToggleTheme }: { onEnter: () => void; theme: ThemeMode; onToggleTheme: () => void }) {
  return <main className="access-screen"><ThemeToggle theme={theme} onToggle={onToggleTheme} className="access-theme-toggle" /><div className="access-orbit orbit-one" /><div className="access-orbit orbit-two" /><section className="access-card"><div className="brand-mark access-mark"><span>P</span><i /></div><p className="access-kicker">PREEXCHANGE</p><h1>Your work,<br /><em>in focus.</em></h1><p className="access-copy">A connected view of projects, clients and performance across your business.</p><div className="access-demo-note"><ShieldCheck size={16} /><span><strong>Demo workspace</strong><br />No real company records are connected.</span></div><button className="primary-button access-button" onClick={onEnter}>Enter demo workspace <ArrowUpRight size={16} /></button><small>This preview uses local browser storage only. It does not authenticate users.</small></section><div className="access-foot"><span>PREEXCHANGE<span className="teal-text">.</span> ADMIN</span><span>SECURE WORKSPACE PREVIEW</span></div></main>
}

function PageContent(props: {
  page: Page; clients: Client[]; projects: Project[]; products: Product[]; transactions: Transaction[]; activity: ActivityItem[]; filteredClients: Client[]; filteredProjects: Project[]; filteredTransactions: Transaction[]; query: string; statusFilter: string; setStatusFilter: (value: string) => void; setQuery: (value: string) => void; onNavigate: (page: Page) => void; onAdd: (kind: NonNullable<ModalState>['kind'], id?: string) => void; onDelete: (kind: 'client' | 'project' | 'product' | 'transaction', id: string) => void; onPeriod: (period: string) => void; period: string; onNotify: (message: string) => void; onReset: () => void
}) {
  const { theme, setTheme } = useTheme()
  switch (props.page) {
    case 'Dashboard': return <Dashboard {...props} />
    case 'Company Overview': return <CompanyOverview />
    case 'Users & Clients': return <ClientsPage {...props} />
    case 'Projects Management': return <ProjectsPage {...props} />
    case 'Finance & Revenue': return <FinancePage {...props} />
    case 'Products & Services': return <ProductsPage {...props} />
    case 'AI & Technology': return <ServiceArea title="AI & Technology" icon={Sparkles} accent="mint" summary="Practical intelligence for ambitious businesses." description="Design, build and integrate AI products that make complex work simpler, faster and more useful." offerings={['AI strategy & readiness', 'Custom machine learning', 'Intelligent workflow automation', 'Natural language applications']} metric="4" metricLabel="active engagements" />
    case 'Web3 & Blockchain': return <ServiceArea title="Web3 & Blockchain" icon={Blocks} accent="violet" summary="Trusted digital infrastructure, built for what comes next." description="From product strategy to production-ready smart contracts, we build transparent systems for connected economies." offerings={['Smart contract engineering', 'Tokenization & digital assets', 'Blockchain integrations', 'Decentralized application design']} metric="2" metricLabel="active builds" />
    case 'Cybersecurity': return <ServiceArea title="Cybersecurity" icon={ShieldCheck} accent="blue" summary="Resilience is a feature. We help you engineer it." description="Security reviews, practical remediation and ongoing oversight designed around the way your business actually operates." offerings={['Application security reviews', 'Cloud posture assessment', 'Incident readiness', 'Security awareness programmes']} metric="3" metricLabel="assessments underway" />
    case 'Digital Marketing': return <ServiceArea title="Digital Marketing" icon={Target} accent="orange" summary="Make every digital interaction earn its place." description="A clear strategy, measurable campaigns and commerce experiences designed to turn attention into lasting growth." offerings={['Performance marketing', 'Brand & content systems', 'E-commerce growth', 'Analytics & conversion optimization']} metric="6" metricLabel="campaigns in motion" />
    case 'Reports & Analytics': return <ReportsPage {...props} />
    case 'Notifications': return <NotificationsPage activity={props.activity} onNotify={props.onNotify} />
    case 'Settings': return <><SettingsPage onReset={props.onReset} onNotify={props.onNotify} /><ThemeSettingsPanel theme={theme} setTheme={setTheme} /></>
    case 'Help & Support': return <HelpPage onNotify={props.onNotify} />
    default: return null
  }
}

function PageHeading({ eyebrow, title, description, action }: { eyebrow?: string; title: ReactNode; description?: string; action?: ReactNode }) {
  const displayEyebrow = eyebrow?.startsWith('MONDAY,') ? `DEMO SNAPSHOT · ${eyebrow}` : eyebrow
  return <div className="page-heading"><div>{displayEyebrow && <div className="section-eyebrow">{displayEyebrow}</div>}<h1>{title}</h1>{description && <p>{description}</p>}</div>{action && <div className="heading-action">{action}</div>}</div>
}
function Button({ children, onClick, variant = 'secondary', icon: Icon, className = '' }: { children: ReactNode; onClick?: () => void; variant?: 'primary' | 'secondary' | 'quiet'; icon?: LucideIcon; className?: string }) {
  return <button className={`button button-${variant} ${className}`} onClick={onClick}>{Icon && <Icon size={15} />}{children}</button>
}
function ThemeToggle({ theme, onToggle, className = '' }: { theme: ThemeMode; onToggle: () => void; className?: string }) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  const Icon = theme === 'dark' ? Sun : Moon
  return <button className={`theme-toggle ${className}`} type="button" aria-label={`Switch to ${nextTheme} mode`} title={`Switch to ${nextTheme} mode`} onClick={onToggle}><Icon size={16} /><span>{theme === 'dark' ? 'Light' : 'Dark'}</span></button>
}
function ThemeSettingsPanel({ theme, setTheme }: { theme: ThemeMode; setTheme: (theme: ThemeMode) => void }) {
  return <section className="panel settings-section theme-settings-card"><div className="settings-section-heading"><span className="settings-icon settings-icon-blue"><Sun size={17} /></span><div><h2>Appearance</h2><p>Choose the workspace theme. Your preference is saved on this browser.</p></div></div><div className="theme-choice-group" role="group" aria-label="Workspace theme"><button type="button" className={`theme-choice ${theme === 'light' ? 'selected' : ''}`} aria-pressed={theme === 'light'} onClick={() => setTheme('light')}><Sun size={16} /><span><strong>Light mode</strong><small>Soft daylight</small></span>{theme === 'light' && <Check size={15} />}</button><button type="button" className={`theme-choice ${theme === 'dark' ? 'selected' : ''}`} aria-pressed={theme === 'dark'} onClick={() => setTheme('dark')}><Moon size={16} /><span><strong>Dark mode</strong><small>Midnight glass</small></span>{theme === 'dark' && <Check size={15} />}</button></div></section>
}
function MetricCard({ label, value, delta, icon: Icon, tint, trend = 'up' }: { label: string; value: string; delta: string; icon: LucideIcon; tint: string; trend?: 'up' | 'down' }) {
  return <div className="metric-card"><div className="metric-top"><span>{label}</span><span className={`metric-icon ${tint}`}><Icon size={17} /></span></div><div className="metric-value">{value}</div><div className="metric-bottom"><span className={`trend-pill ${trend}`}><ArrowUpRight size={12} />{delta}</span><span>vs last month</span></div></div>
}
function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload?.length) return null
  return <div className="chart-tooltip"><span>{label}</span>{payload.map(item => <div key={item.name}><i style={{ background: item.color }} />{item.name}<strong>{item.name === 'revenue' || item.name === 'expenses' ? `₦${item.value.toFixed(1)}m` : item.value}</strong></div>)}</div>
}

function Dashboard({ clients, projects, transactions, activity, onNavigate, onAdd }: Parameters<typeof PageContent>[0]) {
  const activeProjects = projects.filter(item => item.status !== 'Completed').length
  const income = transactions.filter(item => item.type === 'Income' && item.status === 'Paid').reduce((sum, item) => sum + item.amount, 0)
  const overdue = transactions.filter(item => item.status === 'Overdue').length
  return <>
    <PageHeading eyebrow="MONDAY, DECEMBER 22, 2025" title={<>Welcome to <span>PreExchange.</span></>} description="Here’s what’s happening across your business today." action={<Button icon={Plus} variant="primary" onClick={() => onAdd('project')}>New project</Button>} />
    <div className="demo-banner"><span className="demo-banner-icon"><Eye size={14} /></span><span><strong>Illustrative demo data</strong> · These figures and records are examples, not actual company financials.</span><button onClick={() => onNavigate('Settings')}>About this preview <ArrowUpRight size={12} /></button></div>
    <section className="metrics-grid" aria-label="Business overview"><MetricCard label="Total revenue" value={shortMoney(income + 36100000)} delta="12.8%" icon={Wallet} tint="tint-mint" /><MetricCard label="Active projects" value={`${activeProjects.toString().padStart(2, '0')}`} delta="2 new" icon={BriefcaseBusiness} tint="tint-blue" /><MetricCard label="Total clients" value={`${(clients.length + 36).toString().padStart(2, '0')}`} delta="8.2%" icon={Users} tint="tint-violet" /><MetricCard label="Pending tasks" value="18" delta="3 due today" icon={Activity} tint="tint-orange" trend="down" /></section>
    <section className="dashboard-grid">
      <div className="panel revenue-panel"><div className="panel-header"><div><div className="panel-kicker">REVENUE ANALYTICS</div><h2>Income & expenses</h2></div><div className="chart-legend"><span><i className="legend-mint" />Income</span><span><i className="legend-blue" />Expenses</span><select aria-label="Revenue timeframe" defaultValue="6m"><option value="6m">Last 6 months</option><option value="12m">This year</option></select></div></div><div className="revenue-summary"><strong>₦14.2m</strong><span><ArrowUpRight size={13} /> 18.4%</span><small>Revenue in December</small></div><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><AreaChart data={revenueData} margin={{ top: 10, right: 6, left: -18, bottom: 0 }}><defs><linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9be7c5" stopOpacity={0.25} /><stop offset="94%" stopColor="#9be7c5" stopOpacity={0} /></linearGradient><linearGradient id="expenseFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#77a9f6" stopOpacity={0.15} /><stop offset="94%" stopColor="#77a9f6" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="#ffffff10" vertical={false} /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#858797', fontSize: 11 }} dy={10} /><YAxis axisLine={false} tickLine={false} tickFormatter={value => `₦${value}m`} tick={{ fill: '#747887', fontSize: 10 }} /><Tooltip content={<ChartTooltip />} /><Area type="monotone" dataKey="revenue" stroke="#9be7c5" strokeWidth={2} fill="url(#incomeFill)" activeDot={{ r: 4, fill: '#b2f3d9', stroke: '#171920', strokeWidth: 3 }} /><Area type="monotone" dataKey="expenses" stroke="#77a9f6" strokeWidth={2} fill="url(#expenseFill)" activeDot={{ r: 4, fill: '#77a9f6', stroke: '#171920', strokeWidth: 3 }} /></AreaChart></ResponsiveContainer></div><div className="chart-footnote"><span><span className="mini-status" /> Revenue is trending above your 6-month average</span><button onClick={() => onNavigate('Finance & Revenue')}>View financials <ArrowUpRight size={13} /></button></div></div>
      <div className="panel performance-panel"><div className="panel-header"><div><div className="panel-kicker">BUSINESS PERFORMANCE</div><h2>At a glance</h2></div><button className="icon-button panel-more" aria-label="Performance options"><Ellipsis size={18} /></button></div><div className="performance-ring-wrap"><div className="performance-ring"><div><strong>84<span>%</span></strong><small>overall score</small></div></div></div><div className="performance-caption"><span className="trend-pill up"><ArrowUpRight size={12} /> 6.4%</span><span>vs previous period</span></div><div className="performance-breakdown"><div><span><i className="break-mint" />Projects on track</span><strong>92%</strong></div><div><span><i className="break-blue" />Client satisfaction</span><strong>88%</strong></div><div><span><i className="break-violet" />Revenue target</span><strong>73%</strong></div></div></div>
    </section>
    <section className="dashboard-grid lower-grid"><div className="panel projects-panel"><div className="panel-header"><div><div className="panel-kicker">PROJECT DELIVERY</div><h2>Project performance</h2></div><button className="text-action" onClick={() => onNavigate('Projects Management')}>All projects <ArrowUpRight size={13} /></button></div><div className="project-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={projectData} barGap={5} margin={{ top: 14, right: 8, left: -25, bottom: 0 }}><CartesianGrid stroke="#ffffff0c" vertical={false} /><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#858797', fontSize: 11 }} dy={9} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#747887', fontSize: 10 }} /><Tooltip content={<ChartTooltip />} /><Bar dataKey="done" name="Completed" fill="#9be7c5" radius={[4, 4, 0, 0]} maxBarSize={12} /><Bar dataKey="active" name="Active" fill="#5b91e5" radius={[4, 4, 0, 0]} maxBarSize={12} /></BarChart></ResponsiveContainer></div><div className="project-chart-key"><span><i className="legend-mint" />Completed</span><span><i className="legend-blue" />Active</span><span className="key-summary">{projects.length + 17} total projects</span></div></div>
      <div className="panel activity-panel"><div className="panel-header"><div><div className="panel-kicker">LIVE FEED</div><h2>Recent activity</h2></div><button className="icon-button panel-more" aria-label="More activity"><Ellipsis size={18} /></button></div><div className="activity-list">{activity.slice(0, 4).map(item => <div className="activity-item" key={item.id}><div className={`activity-icon activity-${item.color}`}>{item.icon === 'wallet' ? <Wallet size={15} /> : item.icon === 'user' ? <Users size={15} /> : item.icon === 'shield' ? <Shield size={15} /> : <Check size={15} />}</div><div className="activity-content"><strong>{item.title}</strong><span>{item.detail}</span></div><time>{item.time}</time></div>)}</div><button className="activity-link" onClick={() => onNavigate('Notifications')}>Open activity center <ArrowUpRight size={13} /></button></div></section>
    <section className="quick-actions"><span className="quick-label">QUICK ACTIONS</span><button onClick={() => onAdd('client')}><span className="quick-icon quick-blue"><Users size={16} /></span><span><strong>Add a client</strong><small>Start a new relationship</small></span><Plus size={16} /></button><button onClick={() => onAdd('project')}><span className="quick-icon quick-mint"><BriefcaseBusiness size={16} /></span><span><strong>Create a project</strong><small>Move work forward</small></span><Plus size={16} /></button><button onClick={() => onAdd('transaction')}><span className="quick-icon quick-violet"><CreditCard size={16} /></span><span><strong>Record transaction</strong><small>Keep books up to date</small></span><Plus size={16} /></button><div className="quick-overdue"><span className="overdue-dot" /><span><strong>{overdue} payment needs attention</strong><small>Review your finance activity</small></span><button onClick={() => onNavigate('Finance & Revenue')}>Review <ArrowRightIcon /></button></div></section>
  </>
}
function ArrowRightIcon() { return <ChevronRight size={14} /> }

function CompanyOverview() {
  return <><PageHeading eyebrow="ABOUT YOUR ORGANIZATION" title="Company overview" description="A clear view of the people, purpose and services behind PreExchange." action={<Button icon={Pencil} onClick={() => window.alert('Company profile editing is available in workspace settings.')}>Edit profile</Button>} />
    <section className="company-hero"><div className="company-orbit" /><div className="company-monogram">PX<span>.</span></div><div className="company-hero-copy"><span className="company-label"><BadgeCheck size={14} /> PREEXCHANGE</span><h2>PREEXCHANGE</h2><p>Technology with purpose. Innovation built to last.</p></div><div className="company-hero-side"><span className="live-dot" /> Operating<br /><small>Since 2021</small></div></section>
    <section className="company-grid"><div className="panel company-about"><div className="panel-kicker">OUR STORY</div><h3>Building what’s next,<br /><span>with intention.</span></h3><p>A technology and innovation company focused on Artificial Intelligence, Web3, Blockchain Technology, Cybersecurity, Digital Marketing, Mobile Technology and International E-commerce Solutions.</p><p>We partner with ambitious organizations to turn complex technology into thoughtful, dependable products that create real-world value.</p><div className="company-tags"><span>Technology</span><span>Innovation</span><span>International</span></div></div><div className="panel company-details"><div className="panel-kicker">COMPANY DETAILS</div><div className="detail-list"><div><span>Legal name</span><strong>PreExchange</strong></div><div><span>Industry</span><strong>Technology & Innovation</strong></div><div><span>Business type</span><strong>Private Limited Company</strong></div><div><span>Primary market</span><strong>Nigeria · International</strong></div><div><span>Core team</span><strong>12–25 team members</strong></div></div></div></section>
    <section className="contact-strip"><div><span className="contact-icon"><MessageSquareText size={17} /></span><span><small>EMAIL</small><strong>ssztechnova@gmail.com</strong></span><a href="mailto:ssztechnova@gmail.com" aria-label="Email company"><ArrowUpRight size={15} /></a></div><div><span className="contact-icon contact-phone"><Headphones size={17} /></span><span><small>PHONE</small><strong>08032861931</strong></span><a href="tel:08032861931" aria-label="Call company"><ArrowUpRight size={15} /></a></div><div><span className="contact-icon contact-globe"><Globe2 size={17} /></span><span><small>BUSINESS FOCUS</small><strong>Digital-first · Global-ready</strong></span><span className="detail-arrow"><ArrowUpRight size={15} /></span></div></section>
    <div className="section-divider"><span>CAPABILITIES</span><span>Six connected areas of expertise</span></div><div className="capability-grid">{[{ icon: Sparkles, title: 'Artificial Intelligence', detail: 'Automation, intelligence & applied AI', color: 'mint' }, { icon: Blocks, title: 'Web3 & Blockchain', detail: 'Decentralized products & smart contracts', color: 'violet' }, { icon: ShieldCheck, title: 'Cybersecurity', detail: 'Protection, resilience & trust', color: 'blue' }, { icon: Target, title: 'Digital Marketing', detail: 'Growth strategy & digital commerce', color: 'orange' }, { icon: Command, title: 'Mobile Technology', detail: 'Intuitive applications for every device', color: 'pink' }, { icon: Globe2, title: 'International E-commerce', detail: 'Connected commerce across markets', color: 'teal' }].map(item => <div className="capability-item" key={item.title}><span className={`capability-icon ${item.color}`}><item.icon size={17} /></span><strong>{item.title}</strong><small>{item.detail}</small></div>)}</div>
  </>
}

function SearchTools({ query, setQuery, children }: { query: string; setQuery: (query: string) => void; children?: ReactNode }) {
  return <div className="table-tools"><label className="table-search"><Search size={15} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search records..." /></label>{children}</div>
}
function ClientsPage({ clients, filteredClients, query, statusFilter, setStatusFilter, setQuery, onAdd, onDelete }: Parameters<typeof PageContent>[0]) {
  return <><PageHeading eyebrow="RELATIONSHIPS" title="Users & clients" description="Manage your client relationships, contact details and account status." action={<Button variant="primary" icon={Plus} onClick={() => onAdd('client')}>Add client</Button>} /><div className="list-kpis"><span><strong>{clients.length + 36}</strong> total clients</span><span><strong>{clients.filter(client => client.status === 'Active').length + 31}</strong> active accounts</span><span><strong>8</strong> new this month</span></div><div className="panel table-panel"><div className="table-toolbar"><SearchTools query={query} setQuery={setQuery}><label className="select-control"><Filter size={14} /><select aria-label="Filter by client status" value={statusFilter} onChange={event => setStatusFilter(event.target.value)}><option>All status</option><option>Active</option><option>Lead</option><option>Inactive</option></select><ChevronDown size={13} /></label><Button icon={Download} onClick={() => window.alert('Your client list is ready to export in the production version.')}>Export</Button></SearchTools></div><div className="table-scroll"><table><thead><tr><th>CLIENT</th><th>COMPANY</th><th>STATUS</th><th>JOINED</th><th>CONTACT</th><th></th></tr></thead><tbody>{filteredClients.map(client => <tr key={client.id}><td><div className="table-person"><span className={`avatar avatar-${client.color}`}>{client.initials}</span><span><strong>{client.name}</strong><small>{client.email}</small></span></div></td><td>{client.company}</td><td><span className={`status-pill status-${client.status.toLowerCase()}`}><i />{client.status}</span></td><td>{new Date(`${client.joined}T12:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</td><td><a className="phone-link" href={`tel:${client.phone.replaceAll(' ', '')}`}>{client.phone}</a></td><td><RowActions onEdit={() => onAdd('client', client.id)} onDelete={() => onDelete('client', client.id)} /></td></tr>)}</tbody></table>{filteredClients.length === 0 && <EmptyState title="No clients found" detail="Try another search or add your first client." />}</div><div className="table-footer"><span>Showing {filteredClients.length} of {clients.length} demo records</span><div><button disabled aria-label="Previous page"><ChevronLeft size={14} /></button><span>1</span><button aria-label="Next page" onClick={() => window.alert('All local demo records are shown on this page.')}><ChevronRight size={14} /></button></div></div></div></>
}
function RowActions({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  return <div className="row-actions"><button aria-label="Edit record" title="Edit" onClick={onEdit}><Pencil size={14} /></button><button aria-label="Delete record" title="Delete" onClick={onDelete}><X size={15} /></button></div>
}
function EmptyState({ title, detail }: { title: string; detail: string }) { return <div className="empty-state"><Search size={21} /><strong>{title}</strong><span>{detail}</span></div> }

function ProjectsPage({ projects, filteredProjects, query, setQuery, onAdd, onDelete }: Parameters<typeof PageContent>[0]) {
  const completed = projects.filter(item => item.status === 'Completed').length
  return <><PageHeading eyebrow="DELIVERY PIPELINE" title="Projects management" description="Track project health, delivery timelines and budgets in one place." action={<Button variant="primary" icon={Plus} onClick={() => onAdd('project')}>New project</Button>} /><div className="project-status-strip"><div><span className="status-indicator ind-mint" /><strong>{projects.filter(item => item.status === 'In progress').length + 7}</strong><small>In progress</small></div><div><span className="status-indicator ind-blue" /><strong>{projects.filter(item => item.status === 'Review').length + 3}</strong><small>In review</small></div><div><span className="status-indicator ind-violet" /><strong>{completed + 14}</strong><small>Completed</small></div><div className="strip-total"><strong>{projects.length + 24}</strong><small>Total projects</small></div></div><div className="project-list-heading"><div><h2>All projects</h2><span>{filteredProjects.length} records · demo</span></div><SearchTools query={query} setQuery={setQuery}><label className="select-control"><Filter size={14} /><select defaultValue="Most recent" aria-label="Sort projects"><option>Most recent</option><option>Due date</option><option>Budget</option></select><ChevronDown size={13} /></label></SearchTools></div><div className="project-list">{filteredProjects.map((project, index) => <article className="project-card" key={project.id}><div className={`project-symbol project-color-${index % 4}`}><BriefcaseBusiness size={18} /></div><div className="project-main"><div className="project-title-row"><h3>{project.name}</h3><span className={`status-pill status-${project.status.toLowerCase().replace(' ', '-')}`}><i />{project.status}</span></div><div className="project-meta"><span>{project.client}</span><i />{project.category}<i /><span>Due {new Date(`${project.due}T12:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}</span></div><div className="progress-row"><div className="progress-track"><span style={{ width: `${project.progress}%` }} /></div><strong>{project.progress}%</strong></div></div><div className="project-budget"><small>PROJECT VALUE</small><strong>{shortMoney(project.budget)}</strong></div><RowActions onEdit={() => onAdd('project', project.id)} onDelete={() => onDelete('project', project.id)} /></article>)}{filteredProjects.length === 0 && <EmptyState title="No projects found" detail="Add a project or adjust your search." />}</div></>
}

function FinancePage({ transactions, filteredTransactions, query, setQuery, onAdd, onDelete, period, onPeriod }: Parameters<typeof PageContent>[0]) {
  const income = transactions.filter(item => item.type === 'Income').reduce((sum, item) => sum + item.amount, 0) + 18200000
  const expenses = transactions.filter(item => item.type === 'Expense').reduce((sum, item) => sum + item.amount, 0) + 6320000
  const financeData = revenueData.map((item, index) => ({ ...item, profit: Number((item.revenue - item.expenses).toFixed(1)), month: period === 'This year' ? ['Jan', 'Mar', 'May', 'Jul', 'Oct', 'Dec'][index] : item.month }))
  return <><PageHeading eyebrow="FINANCIAL OPERATIONS" title="Finance & revenue" description="Monitor income, operating costs and the financial health of your business." action={<Button variant="primary" icon={Plus} onClick={() => onAdd('transaction')}>Add transaction</Button>} /><div className="demo-inline"><Eye size={13} /> All financial figures below are illustrative demo data.</div><div className="finance-metrics"><MetricCard label="Total income" value={shortMoney(income)} delta="14.6%" icon={ArrowDownLeft} tint="tint-mint" /><MetricCard label="Total expenses" value={shortMoney(expenses)} delta="4.2%" icon={ArrowUpRight} tint="tint-orange" trend="down" /><MetricCard label="Net profit" value={shortMoney(income - expenses)} delta="19.1%" icon={TrendingUp} tint="tint-blue" /><MetricCard label="Outstanding" value="₦2.2m" delta="3 invoices" icon={CreditCard} tint="tint-violet" trend="down" /></div><div className="panel finance-chart-panel"><div className="panel-header"><div><div className="panel-kicker">FINANCIAL PERFORMANCE</div><h2>Income, expenses & net profit</h2></div><select className="period-select" value={period} onChange={event => onPeriod(event.target.value)}><option>Last 6 months</option><option>This year</option></select></div><div className="finance-chart"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={financeData} margin={{ top: 14, right: 10, left: -12, bottom: 0 }}><CartesianGrid stroke="#ffffff10" vertical={false} /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#858797', fontSize: 11 }} dy={8} /><YAxis axisLine={false} tickLine={false} tickFormatter={value => `₦${value}m`} tick={{ fill: '#747887', fontSize: 10 }} /><Tooltip content={<ChartTooltip />} /><Legend iconType="circle" wrapperStyle={{ fontSize: 11, color: '#9699a8', paddingTop: 16 }} /><Bar dataKey="revenue" name="Income" fill="#9be7c5" radius={[4, 4, 0, 0]} maxBarSize={20} /><Bar dataKey="expenses" name="Expenses" fill="#739de4" radius={[4, 4, 0, 0]} maxBarSize={20} /><Line dataKey="profit" name="Net profit" stroke="#d2a7ff" strokeWidth={2} dot={{ r: 3, fill: '#d2a7ff', strokeWidth: 0 }} /></ComposedChart></ResponsiveContainer></div></div><section className="panel table-panel finance-transactions"><div className="panel-header table-section-header"><div><div className="panel-kicker">LEDGER</div><h2>Recent transactions</h2></div><SearchTools query={query} setQuery={setQuery} /></div><TransactionTable transactions={filteredTransactions} onEdit={id => onAdd('transaction', id)} onDelete={id => onDelete('transaction', id)} /></section></>
}
function TransactionTable({ transactions, onEdit, onDelete }: { transactions: Transaction[]; onEdit: (id: string) => void; onDelete: (id: string) => void }) {
  return <div className="table-scroll"><table><thead><tr><th>DESCRIPTION</th><th>DATE</th><th>CATEGORY</th><th>STATUS</th><th>AMOUNT</th><th></th></tr></thead><tbody>{transactions.map(item => <tr key={item.id}><td><div className="transaction-name"><span className={`transaction-type ${item.type === 'Income' ? 'income' : 'expense'}`}>{item.type === 'Income' ? <ArrowDownLeft size={14} /> : <ArrowUpRight size={14} />}</span><strong>{item.description}</strong></div></td><td>{new Date(`${item.date}T12:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</td><td>{item.category}</td><td><span className={`status-pill status-${item.status.toLowerCase()}`}><i />{item.status}</span></td><td className={item.type === 'Income' ? 'amount-income' : 'amount-expense'}>{item.type === 'Income' ? '+' : '−'}{money(item.amount)}</td><td><RowActions onEdit={() => onEdit(item.id)} onDelete={() => onDelete(item.id)} /></td></tr>)}</tbody></table>{transactions.length === 0 && <EmptyState title="No transactions found" detail="Try a different search or record a transaction." />}</div>
}

function ProductsPage({ products, onAdd, onDelete }: Parameters<typeof PageContent>[0]) {
  return <><PageHeading eyebrow="WHAT WE DO" title="Products & services" description="Manage your offerings, availability and commercial details." action={<Button variant="primary" icon={Plus} onClick={() => onAdd('product')}>Add service</Button>} /><div className="products-intro"><div><span className="live-dot" /> {products.length + 8} service offerings</div><span>Curated capabilities for ambitious organizations</span></div><div className="product-grid">{products.map((product, index) => <article className="product-card" key={product.id}><div className={`product-cover cover-${index % 4}`} style={{ backgroundImage: `linear-gradient(180deg, #15172017 0%, #171921c9 100%), url(https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=900&q=80)` }}><span>{product.category}</span><div className="product-cover-mark">{index === 0 ? <Sparkles size={21} /> : index === 1 ? <Shield size={21} /> : index === 2 ? <Blocks size={21} /> : <Target size={21} />}</div></div><div className="product-content"><div className="product-name-row"><h3>{product.name}</h3><span className={`availability availability-${product.status.toLowerCase().replace(' ', '-')}`}><i />{product.status}</span></div><p>{product.description}</p><div className="product-bottom"><span><small>STARTING AT</small><strong>{money(product.price)}</strong></span><div className="row-actions"><button title="Edit service" aria-label="Edit service" onClick={() => onAdd('product', product.id)}><Pencil size={14} /></button><button title="Delete service" aria-label="Delete service" onClick={() => onDelete('product', product.id)}><X size={15} /></button></div></div></div></article>)}</div></>
}

function ServiceArea({ title, icon: Icon, accent, summary, description, offerings, metric, metricLabel }: { title: string; icon: LucideIcon; accent: string; summary: string; description: string; offerings: string[]; metric: string; metricLabel: string }) {
  return <><PageHeading eyebrow="BUSINESS UNIT" title={title} description="A dedicated view of this capability area and its current focus." action={<Button variant="primary" icon={Plus} onClick={() => window.alert(`Contact the team to scope a ${title} engagement.`)}>New engagement</Button>} /><section className={`service-hero service-${accent}`}><div className="service-glow" /><span className="service-big-icon"><Icon size={25} /></span><div className="service-hero-copy"><span>PREEXCHANGE CAPABILITIES</span><h2>{summary}</h2><p>{description}</p></div><div className="service-hero-metric"><strong>{metric}</strong><span>{metricLabel}</span><i><ArrowUpRight size={14} /> +2 this quarter</i></div></section><div className="section-divider"><span>OUR SERVICES</span><span>Connected expertise, considered delivery</span></div><div className="offering-grid">{offerings.map((item, index) => <div className="offering-card" key={item}><span className={`offering-index idx-${accent}`}>0{index + 1}</span><div><strong>{item}</strong><small>{['Strategy & discovery', 'Design & engineering', 'Integration & delivery', 'Ongoing support'][index]}</small></div><ArrowUpRight size={15} /></div>)}</div><div className="service-bottom"><div><span className="bottom-check"><Check size={14} /></span><span><strong>Thoughtful by design</strong><small>Every engagement starts with the business outcome.</small></span></div><div><span className="bottom-check"><Database size={14} /></span><span><strong>Built to scale</strong><small>Production-minded systems, not one-off demos.</small></span></div><div><span className="bottom-check"><Users size={14} /></span><span><strong>People first</strong><small>Technology shaped around real teams and users.</small></span></div></div></>
}

function ReportsPage({ period, onPeriod, clients, projects, transactions }: Parameters<typeof PageContent>[0]) {
  const analyticsData = revenueData.map((item, index) => ({ ...item, clients: [12, 14, 15, 17, 19, 21][index] }))
  return <><PageHeading eyebrow="MEASURE WHAT MATTERS" title="Reports & analytics" description="Explore business growth, customer trends and delivery performance." action={<Button icon={Download} onClick={() => window.alert('Your report is prepared for export in the production version.')}>Export report</Button>} /><div className="demo-inline"><Eye size={13} /> Sample analytics are illustrative and do not represent actual company performance.<label className="report-period"><CalendarDays size={14} /><select value={period} onChange={event => onPeriod(event.target.value)}><option>Last 6 months</option><option>This year</option></select><ChevronDown size={12} /></label></div><div className="report-kpis"><div><small>GROSS REVENUE</small><strong>₦64.3m</strong><span><ArrowUpRight size={12} /> 16.8% year over year</span></div><div><small>CUSTOMER GROWTH</small><strong>+24.6%</strong><span><ArrowUpRight size={12} /> 8 new this month</span></div><div><small>PROJECT COMPLETION</small><strong>91.2%</strong><span><ArrowUpRight size={12} /> 5.3% vs last quarter</span></div><div><small>AVG. PROJECT VALUE</small><strong>₦4.8m</strong><span><ArrowUpRight size={12} /> 11.4% year over year</span></div></div><div className="report-charts"><div className="panel"><div className="panel-header"><div><div className="panel-kicker">BUSINESS GROWTH</div><h2>Revenue & client trend</h2></div><span className="report-tag">Demo report</span></div><div className="report-chart"><ResponsiveContainer width="100%" height="100%"><LineChart data={analyticsData} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}><CartesianGrid stroke="#ffffff10" vertical={false} /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#858797', fontSize: 10 }} dy={8} /><YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: '#858797', fontSize: 10 }} /><YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: '#858797', fontSize: 10 }} /><Tooltip content={<ChartTooltip />} /><Line yAxisId="left" dataKey="revenue" name="Revenue (₦m)" stroke="#9be7c5" strokeWidth={2} dot={false} /><Line yAxisId="right" dataKey="clients" name="New clients" stroke="#d2a7ff" strokeWidth={2} dot={false} /></LineChart></ResponsiveContainer></div></div><div className="panel mix-panel"><div className="panel-header"><div><div className="panel-kicker">REVENUE MIX</div><h2>By service area</h2></div></div><div className="mix-chart"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={channelData} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="84%" paddingAngle={4} stroke="none">{channelData.map((entry, index) => <Cell key={entry.name} fill={chartColors[index]} />)}</Pie><Tooltip content={({ active, payload }) => active && payload?.length ? <div className="chart-tooltip">{payload[0].name}<strong>{payload[0].value}%</strong></div> : null} /></PieChart></ResponsiveContainer><div className="mix-center"><strong>100%</strong><small>revenue</small></div></div><div className="mix-legend">{channelData.map((item, index) => <div key={item.name}><i style={{ background: chartColors[index] }} />{item.name}<strong>{item.value}%</strong></div>)}</div></div></div><div className="report-summary"><div><FileChartColumnIncreasing size={17} /><span><strong>Project health</strong><small>{projects.length + 24} projects · {projects.filter(item => item.status === 'Completed').length + 14} completed in demo data</small></span></div><div><Users size={17} /><span><strong>Client activity</strong><small>{clients.length + 36} accounts · active relationships remain healthy</small></span></div><div><Wallet size={17} /><span><strong>Financial coverage</strong><small>{transactions.length + 42} transactions included in this sample</small></span></div></div></>
}

function NotificationsPage({ activity, onNotify }: { activity: ActivityItem[]; onNotify: (message: string) => void }) {
  return <><PageHeading eyebrow="ACTIVITY CENTER" title="Notifications" description="Keep up with project milestones, client updates and financial activity." action={<Button icon={Check} onClick={() => onNotify('All notifications marked as read')}>Mark all as read</Button>} /><div className="notification-summary"><span className="notification-count">3</span><span><strong>You’re all caught up</strong><small>Latest updates from your demo workspace.</small></span><button onClick={() => onNotify('Notification preferences opened in settings')}>Preferences <ArrowUpRight size={13} /></button></div><div className="notification-feed">{activity.map((item, index) => <article className="notification-row" key={item.id}><span className={`activity-icon activity-${item.color}`}>{item.icon === 'wallet' ? <Wallet size={15} /> : item.icon === 'user' ? <Users size={15} /> : item.icon === 'shield' ? <Shield size={15} /> : <Check size={15} />}</span><div><strong>{item.title}</strong><p>{item.detail}</p><small>{item.time} · {index < 2 ? 'Unread' : 'Read'}</small></div>{index < 2 && <i className="unread-dot" />}</article>)}</div><div className="notification-tip"><Bell size={15} /><span><strong>Stay in the loop</strong><small>Choose which updates matter in Settings → Notifications.</small></span><ChevronRight size={15} /></div></>
}

function SettingsPage({ onReset, onNotify }: { onReset: () => void; onNotify: (message: string) => void }) {
  const [toggles, setToggles] = useStored('technova-settings', { email: true, project: true, finance: false, weekly: true, compact: false })
  const toggle = (key: keyof typeof toggles) => setToggles(state => ({ ...state, [key]: !state[key] }))
  return <><PageHeading eyebrow="WORKSPACE PREFERENCES" title="Settings" description="Manage your profile, workspace preferences and notification controls." action={<Button variant="primary" icon={Check} onClick={() => onNotify('Settings saved in this browser')}>Save changes</Button>} /><div className="settings-layout"><nav className="settings-nav"><a className="selected"><Building2 size={15} />Company</a><a><Users size={15} />Admin profile</a><a><Bell size={15} />Notifications</a><a><LockKeyhole size={15} />Security</a><a><Command size={15} />Appearance</a></nav><div className="settings-content"><section className="panel settings-section"><div className="settings-section-heading"><span className="settings-icon"><Building2 size={17} /></span><div><h2>Company profile</h2><p>Business identity and primary contact details.</p></div></div><div className="settings-fields"><label>Company name<input defaultValue="PreExchange" /></label><label>Contact email<input type="email" defaultValue="ssztechnova@gmail.com" /></label><label>Phone number<input defaultValue="08032861931" /></label><label>Industry<select defaultValue="Technology & Innovation"><option>Technology & Innovation</option><option>Software & Services</option><option>Financial Technology</option></select></label></div><span className="field-note">These settings are saved locally in the demo only.</span></section><section className="panel settings-section"><div className="settings-section-heading"><span className="settings-icon settings-icon-violet"><Bell size={17} /></span><div><h2>Notifications</h2><p>Choose the updates you would like to see.</p></div></div><SettingToggle label="Email notifications" detail="Important workspace updates and announcements" checked={toggles.email} onChange={() => toggle('email')} /><SettingToggle label="Project activity" detail="Milestones, mentions and delivery updates" checked={toggles.project} onChange={() => toggle('project')} /><SettingToggle label="Finance reminders" detail="Payment and invoice status changes" checked={toggles.finance} onChange={() => toggle('finance')} /><SettingToggle label="Weekly summary" detail="A Monday overview of your workspace" checked={toggles.weekly} onChange={() => toggle('weekly')} /></section><section className="panel settings-section"><div className="settings-section-heading"><span className="settings-icon settings-icon-blue"><LockKeyhole size={17} /></span><div><h2>Security & access</h2><p>Demo access is not a security boundary.</p></div></div><div className="security-note"><ShieldCheck size={16} /><span><strong>Local demo session</strong><small>There is no password or server-side identity provider configured. Do not enter confidential data.</small></span><span className="status-pill status-pending"><i />Preview</span></div><div className="security-actions"><Button icon={LockKeyhole} onClick={() => onNotify('Password management requires a server identity provider.')}>Password management</Button><Button icon={Database} onClick={onReset}>Restore sample data</Button></div></section><section className="settings-section appearance-section"><div className="settings-section-heading"><span className="settings-icon settings-icon-orange"><Command size={17} /></span><div><h2>Appearance</h2><p>Personalize how the workspace feels.</p></div></div><div className="appearance-choice"><div className="appearance-preview selected"><span /><span /><span /></div><div><strong>Midnight glass</strong><small>Current workspace theme</small></div><span className="selected-check"><Check size={13} /></span></div><SettingToggle label="Compact data tables" detail="Fit more rows in dense workspace views" checked={toggles.compact} onChange={() => toggle('compact')} /></section></div></div></>
}
function SettingToggle({ label, detail, checked, onChange }: { label: string; detail: string; checked: boolean; onChange: () => void }) {
  return <div className="setting-toggle-row"><span><strong>{label}</strong><small>{detail}</small></span><button className={`toggle ${checked ? 'is-on' : ''}`} role="switch" aria-checked={checked} aria-label={label} onClick={onChange}><i /></button></div>
}

function HelpPage({ onNotify }: { onNotify: (message: string) => void }) {
  const [open, setOpen] = useState('Getting started')
  const faqs = [
    ['Getting started', 'This dashboard is a local interactive preview. Use the sidebar to move between company areas. Sample data is saved in this browser and can be restored in Settings.'],
    ['Where is my data stored?', 'Client, project, product, transaction and preference records are stored in this browser using localStorage. They are not sent to a server and are not shared across devices.'],
    ['Can I invite my team?', 'Team invitations and roles need a server-backed identity provider. This preview does not create user accounts or protect data.'],
    ['How do I get support?', 'Email ssztechnova@gmail.com or call 08032861931.'],
  ]
  return <><PageHeading eyebrow="WE’RE HERE TO HELP" title="Help & support" description="Answers for the preview and ways to get in touch with the PreExchange team." action={<Button icon={MessageSquareText} onClick={() => window.location.href = 'mailto:ssztechnova@gmail.com'}>Contact support</Button>} /><section className="support-hero"><span><Headphones size={20} /></span><div><small>NEED A HAND?</small><h2>Let’s find the right answer.</h2><p>Browse common questions or reach our team directly.</p></div><a href="mailto:ssztechnova@gmail.com">ssztechnova@gmail.com <ArrowUpRight size={14} /></a></section><div className="help-content"><section className="faq-section"><div className="panel-kicker">COMMON QUESTIONS</div>{faqs.map(([question, answer]) => <div className={`faq-item ${open === question ? 'faq-open' : ''}`} key={question}><button onClick={() => setOpen(open === question ? '' : question)}><strong>{question}</strong><ChevronDown size={16} /></button>{open === question && <p>{answer}</p>}</div>)}</section><aside className="support-contact"><span className="support-contact-icon"><MessageSquareText size={18} /></span><h3>Talk to a person</h3><p>Our team can help you learn more about PreExchange and our services.</p><a href="mailto:ssztechnova@gmail.com">Send an email <ArrowUpRight size={14} /></a><a href="tel:08032861931">Call 08032861931 <ArrowUpRight size={14} /></a><div className="support-hours"><span className="live-dot" /> Usually responds within one business day</div></aside></div><section className="feedback-strip"><span><Sparkles size={16} /></span><strong>Have feedback about this preview?</strong><small>Help shape the workspace experience.</small><Button onClick={() => onNotify('Thanks, feedback collection is not enabled in this preview.')}>Share feedback</Button></section></>
}

function RecordModal({ modal, clients, projects, products, transactions, onClose, onSave }: { modal: NonNullable<ModalState>; clients: Client[]; projects: Project[]; products: Product[]; transactions: Transaction[]; onClose: () => void; onSave: (event: FormEvent<HTMLFormElement>) => void }) {
  const existing = modal.kind === 'client' ? clients.find(item => item.id === modal.id) : modal.kind === 'project' ? projects.find(item => item.id === modal.id) : modal.kind === 'product' ? products.find(item => item.id === modal.id) : transactions.find(item => item.id === modal.id)
  const titles = { client: existing ? 'Edit client' : 'Add a client', project: existing ? 'Edit project' : 'Create a project', product: existing ? 'Edit service' : 'Add a service', transaction: existing ? 'Edit transaction' : 'Record a transaction' }
  const clientsOptions = [...clients.map(item => item.company), 'New client relationship']
  return <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}><section className="record-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-header"><div><span className="panel-kicker">WORKSPACE RECORD</span><h2 id="modal-title">{titles[modal.kind]}</h2></div><button className="icon-button" onClick={onClose} aria-label="Close dialog"><X size={18} /></button></div><form onSubmit={onSave} className="record-form">
    {modal.kind === 'client' && <><label>Full name<input name="name" required maxLength={70} defaultValue={(existing as Client | undefined)?.name} placeholder="e.g. Amara Okafor" autoFocus /></label><label>Company<input name="company" required maxLength={90} defaultValue={(existing as Client | undefined)?.company} placeholder="Company or organization" /></label><label>Email address<input name="email" type="email" required maxLength={120} defaultValue={(existing as Client | undefined)?.email} placeholder="name@company.com" /></label><label>Phone number<input name="phone" required maxLength={24} defaultValue={(existing as Client | undefined)?.phone} placeholder="+234 800 000 0000" /></label><label>Status<select name="status" defaultValue={(existing as Client | undefined)?.status || 'Active'}><option>Active</option><option>Lead</option><option>Inactive</option></select></label></>}
    {modal.kind === 'project' && <><label>Project name<input name="name" required maxLength={90} defaultValue={(existing as Project | undefined)?.name} placeholder="Project name" autoFocus /></label><label>Client<select name="client" defaultValue={(existing as Project | undefined)?.client || clientsOptions[0]}>{clientsOptions.map(name => <option key={name}>{name}</option>)}</select></label><label>Service area<select name="category" defaultValue={(existing as Project | undefined)?.category || 'AI & Technology'}>{['AI & Technology', 'Web3 & Blockchain', 'Cybersecurity', 'Digital Marketing', 'Mobile Technology', 'E-commerce'].map(value => <option key={value}>{value}</option>)}</select></label><div className="form-two-col"><label>Project value (NGN)<input name="budget" type="number" min="0" required defaultValue={(existing as Project | undefined)?.budget || ''} placeholder="0" /></label><label>Progress (%)<input name="progress" type="number" min="0" max="100" required defaultValue={(existing as Project | undefined)?.progress || 0} /></label></div><div className="form-two-col"><label>Due date<input name="due" type="date" required defaultValue={(existing as Project | undefined)?.due || ''} /></label><label>Status<select name="status" defaultValue={(existing as Project | undefined)?.status || 'Planning'}><option>Planning</option><option>In progress</option><option>Review</option><option>Completed</option></select></label></div></>}
    {modal.kind === 'product' && <><label>Service name<input name="name" required maxLength={90} defaultValue={(existing as Product | undefined)?.name} placeholder="Service or product name" autoFocus /></label><label>Description<textarea name="description" required maxLength={240} rows={3} defaultValue={(existing as Product | undefined)?.description} placeholder="Describe the value this service provides" /></label><div className="form-two-col"><label>Category<select name="category" defaultValue={(existing as Product | undefined)?.category || 'Artificial Intelligence'}>{['Artificial Intelligence', 'Cybersecurity', 'Web3 & Blockchain', 'Digital Marketing', 'Mobile Technology', 'E-commerce'].map(value => <option key={value}>{value}</option>)}</select></label><label>Starting price<input name="price" type="number" min="0" required defaultValue={(existing as Product | undefined)?.price || ''} placeholder="0" /></label></div><label>Availability<select name="status" defaultValue={(existing as Product | undefined)?.status || 'Available'}><option>Available</option><option>In development</option><option>Paused</option></select></label><label>Image identifier <span className="optional-label">optional</span><input name="image" defaultValue={(existing as Product | undefined)?.image} placeholder="photo-1519389950473-47ba0277781c" /></label></>}
    {modal.kind === 'transaction' && <><label>Description<input name="description" required maxLength={100} defaultValue={(existing as Transaction | undefined)?.description} placeholder="Transaction description" autoFocus /></label><div className="form-two-col"><label>Type<select name="type" defaultValue={(existing as Transaction | undefined)?.type || 'Income'}><option>Income</option><option>Expense</option></select></label><label>Amount (NGN)<input name="amount" type="number" required min="1" defaultValue={(existing as Transaction | undefined)?.amount || ''} placeholder="0" /></label></div><div className="form-two-col"><label>Category<input name="category" required maxLength={50} defaultValue={(existing as Transaction | undefined)?.category} placeholder="e.g. Project payment" /></label><label>Date<input name="date" type="date" required defaultValue={(existing as Transaction | undefined)?.date || new Date().toISOString().slice(0, 10)} /></label></div><label>Payment status<select name="status" defaultValue={(existing as Transaction | undefined)?.status || 'Paid'}><option>Paid</option><option>Pending</option><option>Overdue</option></select></label></>}
    <div className="modal-actions"><Button onClick={onClose}>Cancel</Button><Button variant="primary" icon={Check}>{existing ? 'Save changes' : 'Add record'}</Button></div></form></section></div>
}

export default App
