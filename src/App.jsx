import React, { useState, useEffect } from 'react';
import { 
  Rocket, 
  LayoutDashboard, 
  Sparkles, 
  Package, 
  ShoppingCart, 
  Zap, 
  Smartphone, 
  Globe, 
  Eye, 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  MessageSquare, 
  ChevronRight, 
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Users,
  Layers,
  Settings,
  RefreshCw,
  Search,
  FileText,
  Lock,
  Mail,
  User,
  Shield,
  Megaphone,
  LifeBuoy,
  Database,
  Download,
  Key,
  FolderOpen,
  Send,
  HelpCircle
} from 'lucide-react';
import { businessTypes, mockOrders, mockAutomationRules } from './mockData';

export default function App() {
  // Authentication & Multi-Role States
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userRole, setUserRole] = useState('user'); // 'user', 'admin', 'marketing', 'support'
  const [currentUserEmail, setCurrentUserEmail] = useState('');

  // Standard User States
  const [activeTab, setActiveTab] = useState('wizard'); // 'wizard', 'dashboard', 'builder', 'products', 'orders', 'automation'
  const [selectedBusiness, setSelectedBusiness] = useState(businessTypes[1]); // Default to Grocery
  const [brandName, setBrandName] = useState('FreshMart');
  const [brandColor, setBrandColor] = useState('#FF7300'); // Orange accent default
  const [borderRadius, setBorderRadius] = useState(8);
  const [fontFamily, setFontFamily] = useState("'Inter', sans-serif");
  const [channels, setChannels] = useState([
    { id: 'web', name: 'Website', status: 'Live', type: 'web', url: 'freshmart.quikapp.shop' },
    { id: 'android', name: 'Android App', status: 'Live', type: 'mobile', url: 'Download APK / AAB' },
    { id: 'ios', name: 'iPhone App', status: 'In Review', type: 'mobile', url: 'App Store bundle ready' },
    { id: 'whatsapp', name: 'WhatsApp Catalog', status: 'Active', type: 'chat', url: 'Catalog active' }
  ]);

  // Deployment & Keystore Configuration States
  const [ftpHost, setFtpHost] = useState('ftp.freshmart.com');
  const [ftpUser, setFtpUser] = useState('freshmart_deploy');
  const [ftpPass, setFtpPass] = useState('••••••••••••');
  const [ftpDir, setFtpDir] = useState('/public_html');
  const [ftpDeploying, setFtpDeploying] = useState(false);

  // AWS S3 Admin Config
  const [s3AccessKey, setS3AccessKey] = useState('AKIAIOSFODNN7EXAMPLE');
  const [s3SecretKey, setS3SecretKey] = useState('wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY');
  const [s3Region, setS3Region] = useState('ap-south-1');
  const [s3Bucket, setS3Bucket] = useState('quikapp-encrypted-store');
  const [s3Encrypt, setS3Encrypt] = useState(true);

  // Android Keystore Generator Config
  const [keyAlias, setKeyAlias] = useState('freshmart-key');
  const [keyPass, setKeyPass] = useState('keystore_pass_123');
  const [keyValidity, setKeyValidity] = useState(25);
  const [keyOrg, setKeyOrg] = useState('FreshMart Retail Ltd');
  const [keystoreLogs, setKeystoreLogs] = useState([]);
  const [generatingKeystore, setGeneratingKeystore] = useState(false);
  const [keystoreGenerated, setKeystoreGenerated] = useState(false);

  // Tech Support State
  const [supportTickets, setSupportTickets] = useState([
    { id: 'T-501', client: 'Aarav Sharma', subject: 'Android App compile error', priority: 'High', status: 'Open' },
    { id: 'T-502', client: 'Priya Patel', subject: 'Custom domain mapping pending', priority: 'Medium', status: 'In Progress' },
    { id: 'T-503', client: 'Rahul Verma', subject: 'S3 asset upload timeout', priority: 'Low', status: 'Resolved' }
  ]);

  // Marketing State
  const [broadcastTitle, setBroadcastTitle] = useState('Mid-Summer Weekend Sale! 🌞');
  const [broadcastBody, setBroadcastBody] = useState('Get up to 40% off on all products. Valid only for app users!');
  const [broadcastSegment, setBroadcastSegment] = useState('All Customers');

  // React state collections
  const [products, setProducts] = useState(selectedBusiness.products);
  const [orders, setOrders] = useState(mockOrders);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [automationRules, setAutomationRules] = useState(mockAutomationRules);
  const [newTrigger, setNewTrigger] = useState('Order Placed');
  const [newAction, setNewAction] = useState('Send WhatsApp Confirmation');

  // AI Studio State
  const [aiProduct, setAiProduct] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [generatedDescription, setGeneratedDescription] = useState('');
  const [generatedSeo, setGeneratedSeo] = useState({ title: '', tags: '' });

  // Wizard Flow States
  const [wizardStep, setWizardStep] = useState(1);
  const [isBuilding, setIsBuilding] = useState(false);
  const [buildProgress, setBuildProgress] = useState(0);
  const [previewMode, setPreviewMode] = useState('web'); // 'web' or 'mobile'
  const [visibleComponents, setVisibleComponents] = useState({
    announcement: true,
    hero: true,
    categories: true,
    products: true,
    newsletter: true,
    footer: true
  });

  // Handle Quick Login selection
  const handleQuickLogin = (role) => {
    let mockEmail = '';
    if (role === 'admin') mockEmail = 'admin@quikapp.co';
    else if (role === 'marketing') mockEmail = 'marketing@quikapp.co';
    else if (role === 'support') mockEmail = 'support@quikapp.co';
    else mockEmail = 'user@freshmart.com';

    setUserRole(role);
    setCurrentUserEmail(mockEmail);
    setEmail(mockEmail);
    setPassword('password123');
    setIsLoggedIn(true);
  };

  const handleCustomLogin = (e) => {
    e.preventDefault();
    if (!email) return;
    
    // Auto-detect role by email prefix if keyword present
    let role = 'user';
    if (email.includes('admin')) role = 'admin';
    else if (email.includes('marketing')) role = 'marketing';
    else if (email.includes('support')) role = 'support';

    setUserRole(role);
    setCurrentUserEmail(email);
    setIsLoggedIn(true);
  };

  // Run simulated keystore generation
  const handleGenerateKeystore = () => {
    setGeneratingKeystore(true);
    setKeystoreLogs(['Initiating Java Keytool keystore generator...']);
    
    setTimeout(() => {
      setKeystoreLogs(prev => [...prev, `cmd > keytool -genkeypair -v -keystore ${keyAlias}.keystore -alias ${keyAlias} -keyalg RSA -keysize 2048 -validity ${keyValidity * 365}`]);
    }, 500);

    setTimeout(() => {
      setKeystoreLogs(prev => [...prev, `Keystore owner identity: CN=${brandName}, O=${keyOrg}, C=IN`]);
    }, 1200);

    setTimeout(() => {
      setKeystoreLogs(prev => [...prev, 'Generating 2048 bit RSA key pair and self-signed certificate...', '[OK] Keystore signature generated successfully.', 'File: release.keystore saved securely in system pipeline.']);
      setGeneratingKeystore(false);
      setKeystoreGenerated(true);
    }, 2500);
  };

  // Run FTP Deploy simulation
  const handleFtpDeploy = () => {
    setFtpDeploying(true);
    setTimeout(() => {
      setFtpDeploying(false);
      alert(`Site files compiled and successfully deployed to ftp://${ftpHost}${ftpDir}!`);
    }, 2000);
  };

  // Generate AI Description
  const handleGenerateAIDescription = (product) => {
    setAiProduct(product);
    setAiLoading(true);
    setGeneratedDescription('');
    
    setTimeout(() => {
      setAiLoading(false);
      setGeneratedDescription(
        `Discover the ultimate ${product.name}! Specially designed for those who appreciate premium quality and outstanding value. Crafted with meticulously selected materials, this ${product.category.toLowerCase()} standout item offers comfort, reliability, and modern style suited for daily use.`
      );
      setGeneratedSeo({
        title: `Buy ${product.name} Online | Best Price - ${brandName}`,
        tags: `${product.name.toLowerCase()}, buy ${product.name.toLowerCase()}, ${brandName.toLowerCase()}, premium ${product.category.toLowerCase()}`
      });
    }, 1500);
  };

  const handleApplyAiText = () => {
    setProducts(products.map(p => p.id === aiProduct.id ? { ...p, description: generatedDescription } : p));
    setAiProduct(null);
  };

  // Sync products when business type changes
  useEffect(() => {
    setProducts(selectedBusiness.products);
  }, [selectedBusiness]);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', flexDirection: 'column' }}>
      
      {/* Logged Out View: Authentication Page */}
      {!isLoggedIn ? (
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          backgroundImage: 'radial-gradient(at 50% 50%, rgba(255, 115, 0, 0.05) 0px, transparent 50%)'
        }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '440px', padding: '2.5rem', borderRadius: '20px' }}>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'center', marginBottom: '2rem' }}>
              <div style={{
                background: 'linear-gradient(135deg, #FF7300, #FFB600)',
                padding: '0.6rem',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Sparkles size={24} color="#fff" />
              </div>
              <div style={{ textAlign: 'left' }}>
                <h1 style={{ fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.025em', color: 'var(--text-primary)' }}>
                  QuikApp <span style={{ color: 'var(--accent-orange)' }}>Commerce</span>
                </h1>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>eCommerce Operating System</span>
              </div>
            </div>

            <form onSubmit={handleCustomLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', textAlign: 'center', marginBottom: '0.25rem' }}>
                Log in to your Dashboard
              </h2>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input 
                    type="email" 
                    placeholder="name@company.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.7rem 1rem 0.7rem 2.4rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      background: '#fff',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input 
                    type="password" 
                    placeholder="••••••••••••"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.7rem 1rem 0.7rem 2.4rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      background: '#fff',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem', fontWeight: 600 }}>
                Sign In
              </button>
            </form>

            <div style={{ margin: '1.5rem 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <span style={{ height: '1px', background: 'var(--border-color)', flex: 1 }}></span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Quick Login Profiles</span>
              <span style={{ height: '1px', background: 'var(--border-color)', flex: 1 }}></span>
            </div>

            {/* Quick Login Buttons */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <button className="btn btn-secondary" onClick={() => handleQuickLogin('user')} style={{ fontSize: '0.75rem', padding: '0.5rem' }}>
                <User size={14} color="var(--accent-orange)" /> Merchant User
              </button>
              <button className="btn btn-secondary" onClick={() => handleQuickLogin('admin')} style={{ fontSize: '0.75rem', padding: '0.5rem' }}>
                <Shield size={14} color="var(--accent-blue)" /> System Admin
              </button>
              <button className="btn btn-secondary" onClick={() => handleQuickLogin('marketing')} style={{ fontSize: '0.75rem', padding: '0.5rem' }}>
                <Megaphone size={14} color="var(--accent-purple)" /> Marketing
              </button>
              <button className="btn btn-secondary" onClick={() => handleQuickLogin('support')} style={{ fontSize: '0.75rem', padding: '0.5rem' }}>
                <LifeBuoy size={14} color="var(--accent-emerald)" /> Support Team
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Logged In View */
        <>
          {/* Header */}
          <header className="glass-panel" style={{
            margin: '1rem',
            padding: '1rem 2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderRadius: '16px',
            backgroundColor: '#ffffff'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                background: 'linear-gradient(135deg, #FF7300, #FFB600)',
                padding: '0.5rem',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Sparkles size={24} color="#fff" />
              </div>
              <div>
                <h1 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.025em' }}>
                  QuikApp <span style={{ color: 'var(--accent-orange)' }}>Commerce</span>
                </h1>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>eCommerce Operating System</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span className={`badge ${
                userRole === 'admin' ? 'badge-blue' : userRole === 'marketing' ? 'badge-purple' : userRole === 'support' ? 'badge-emerald' : 'badge-orange'
              }`} style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
                {userRole === 'admin' && <Shield size={12} />}
                {userRole === 'marketing' && <Megaphone size={12} />}
                {userRole === 'support' && <LifeBuoy size={12} />}
                {userRole === 'user' && <User size={12} />}
                Role: {userRole.toUpperCase()}
              </span>
              
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {currentUserEmail}
              </div>

              <button className="btn btn-secondary" onClick={() => setIsLoggedIn(false)} style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                Sign Out
              </button>
            </div>
          </header>

          {/* Core App Layout */}
          <div style={{ display: 'flex', flex: 1, padding: '0 1rem 1rem 1rem', gap: '1rem' }}>
            
            {/* Sidebar Left Navigation */}
            <aside className="glass-panel" style={{ width: '260px', display: 'flex', flexDirection: 'column', gap: '0.5rem', borderRadius: '16px', backgroundColor: '#ffffff' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', padding: '0.5rem 0.75rem' }}>
                {userRole.toUpperCase()} PANEL
              </span>

              {/* USER ROLE MENU */}
              {userRole === 'user' && (
                <>
                  <button className={`btn ${activeTab === 'wizard' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('wizard')} style={{ justifyContent: 'flex-start', width: '100%', padding: '0.75rem 1rem' }}>
                    <Rocket size={18} /> <span>Store Setup Wizard</span>
                  </button>
                  <button className={`btn ${activeTab === 'builder' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('builder')} style={{ justifyContent: 'flex-start', width: '100%', padding: '0.75rem 1rem' }}>
                    <Globe size={18} /> <span>Visual Customizer</span>
                  </button>
                  <button className={`btn ${activeTab === 'products' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('products')} style={{ justifyContent: 'flex-start', width: '100%', padding: '0.75rem 1rem' }}>
                    <Package size={18} /> <span>Product Catalog</span>
                  </button>
                  <button className={`btn ${activeTab === 'orders' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('orders')} style={{ justifyContent: 'flex-start', width: '100%', padding: '0.75rem 1rem' }}>
                    <ShoppingCart size={18} /> <span>Order dispatch</span>
                  </button>
                  <button className={`btn ${activeTab === 'automation' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('automation')} style={{ justifyContent: 'flex-start', width: '100%', padding: '0.75rem 1rem' }}>
                    <Zap size={18} /> <span>Automation Engine</span>
                  </button>
                </>
              )}

              {/* ADMIN ROLE MENU */}
              {userRole === 'admin' && (
                <>
                  <button className={`btn ${activeTab === 'admin_s3' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('admin_s3')} style={{ justifyContent: 'flex-start', width: '100%', padding: '0.75rem 1rem' }}>
                    <Database size={18} /> <span>AWS S3 Storage</span>
                  </button>
                  <button className={`btn ${activeTab === 'admin_keystore' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('admin_keystore')} style={{ justifyContent: 'flex-start', width: '100%', padding: '0.75rem 1rem' }}>
                    <Key size={18} /> <span>Android Keystores</span>
                  </button>
                  <button className={`btn ${activeTab === 'admin_users' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('admin_users')} style={{ justifyContent: 'flex-start', width: '100%', padding: '0.75rem 1rem' }}>
                    <Users size={18} /> <span>User Database</span>
                  </button>
                </>
              )}

              {/* MARKETING ROLE MENU */}
              {userRole === 'marketing' && (
                <>
                  <button className={`btn ${activeTab === 'mktg_campaigns' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('mktg_campaigns')} style={{ justifyContent: 'flex-start', width: '100%', padding: '0.75rem 1rem' }}>
                    <Megaphone size={18} /> <span>Push Campaigns</span>
                  </button>
                  <button className={`btn ${activeTab === 'mktg_whatsapp' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('mktg_whatsapp')} style={{ justifyContent: 'flex-start', width: '100%', padding: '0.75rem 1rem' }}>
                    <MessageSquare size={18} /> <span>WhatsApp Blaster</span>
                  </button>
                </>
              )}

              {/* TECH SUPPORT ROLE MENU */}
              {userRole === 'support' && (
                <>
                  <button className={`btn ${activeTab === 'support_tickets' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('support_tickets')} style={{ justifyContent: 'flex-start', width: '100%', padding: '0.75rem 1rem' }}>
                    <LifeBuoy size={18} /> <span>Tickets Queue</span>
                  </button>
                </>
              )}

              <div style={{ marginTop: 'auto', padding: '0.75rem', background: 'rgba(15, 23, 42, 0.02)', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
                  Deployment Targets
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Globe size={12} /> AWS S3 Assets</span>
                    <span style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>● Active</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Smartphone size={12} /> Android APK/AAB</span>
                    <span style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>● Ready</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Smartphone size={12} /> iOS IPA Bundle</span>
                    <span style={{ color: 'var(--accent-blue)', fontWeight: 600 }}>● Sign Ready</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Content Area Panel */}
            <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto', gap: '1.5rem' }}>
              
              {/* ADMIN: AWS S3 Storage Panel */}
              {userRole === 'admin' && activeTab === 'admin_s3' && (
                <div className="glass-panel animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>AWS S3 Cloud Storage Integration</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Configure user asset directories, image folders, and secure database backup storage rules.</p>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div>
                        <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>AWS Access Key ID</label>
                        <input type="text" value={s3AccessKey} onChange={(e) => setS3AccessKey(e.target.value)} style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.9rem', fontFamily: 'monospace' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>AWS Secret Access Key</label>
                        <input type="password" value={s3SecretKey} onChange={(e) => setS3SecretKey(e.target.value)} style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.9rem', fontFamily: 'monospace' }} />
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div>
                        <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>AWS Region</label>
                        <input type="text" value={s3Region} onChange={(e) => setS3Region(e.target.value)} style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.9rem' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>S3 Bucket Name</label>
                        <input type="text" value={s3Bucket} onChange={(e) => setS3Bucket(e.target.value)} style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.9rem' }} />
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255, 115, 0, 0.05)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255,115,0,0.1)' }}>
                    <input type="checkbox" checked={s3Encrypt} onChange={() => setS3Encrypt(!s3Encrypt)} style={{ cursor: 'pointer' }} />
                    <div>
                      <strong style={{ fontSize: '0.9rem', color: 'var(--accent-orange)', display: 'block' }}>Enable SSE-S3 Cryptography</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Automatically encrypt all user uploaded images, assets, and catalog resources before saving to disk.</span>
                    </div>
                  </div>

                  <div>
                    <button className="btn btn-primary" onClick={() => alert('S3 Credentials securely updated & validated')}>Save S3 Configuration</button>
                  </div>
                </div>
              )}

              {/* ADMIN: Android Keystores Panel */}
              {userRole === 'admin' && activeTab === 'admin_keystore' && (
                <div className="glass-panel animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Android Keystore Generator</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Generate upload keystores automatically for users to sign Android App Bundles (AAB) for Play Store deployment.</p>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div>
                        <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Keystore Key Alias</label>
                        <input type="text" value={keyAlias} onChange={(e) => setKeyAlias(e.target.value)} style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.9rem' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Keystore Password</label>
                        <input type="password" value={keyPass} onChange={(e) => setKeyPass(e.target.value)} style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.9rem' }} />
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div>
                        <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Validity (Years)</label>
                        <input type="number" value={keyValidity} onChange={(e) => setKeyValidity(Number(e.target.value))} style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.9rem' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Organization Name</label>
                        <input type="text" value={keyOrg} onChange={(e) => setKeyOrg(e.target.value)} style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.9rem' }} />
                      </div>
                    </div>
                  </div>

                  <div>
                    <button className="btn btn-primary" onClick={handleGenerateKeystore} disabled={generatingKeystore}>
                      {generatingKeystore ? 'Generating signing credentials...' : 'Generate New Keystore'}
                    </button>
                  </div>

                  {keystoreLogs.length > 0 && (
                    <div style={{ background: '#0f172a', padding: '1rem', borderRadius: '8px', border: '1px solid #334155' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--accent-orange)', display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Java tool compilation logs:</span>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontFamily: 'monospace', fontSize: '0.8rem', color: '#38bdf8' }}>
                        {keystoreLogs.map((log, idx) => (
                          <div key={idx}>{log}</div>
                        ))}
                      </div>
                      {keystoreGenerated && (
                        <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                          <button className="btn btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }} onClick={() => alert('Downloading freshmart.keystore...')}>
                            <Download size={14} /> Download Keystore File (.keystore)
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* ADMIN: Users List Panel */}
              {userRole === 'admin' && activeTab === 'admin_users' && (
                <div className="glass-panel animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Registered Merchant Accounts</h2>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontWeight: 'bold' }}>
                          <th style={{ padding: '0.75rem 0.5rem' }}>Merchant Name</th>
                          <th style={{ padding: '0.75rem 0.5rem' }}>Login Account</th>
                          <th style={{ padding: '0.75rem 0.5rem' }}>Connected S3 Bucket</th>
                          <th style={{ padding: '0.75rem 0.5rem' }}>App Targets</th>
                          <th style={{ padding: '0.75rem 0.5rem' }}>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { name: 'Moda Vintage Store', email: 'user@freshmart.com', bucket: 'modavintage-bucket', targets: 'Web, Android', status: 'Active' },
                          { name: 'VoltGizmos Electro', email: 'voltgizmo@quikapp.co', bucket: 'voltgizmos-bucket', targets: 'Web, Android, iOS', status: 'Active' },
                          { name: 'BiteHaus Cafe', email: 'bitehaus@quikapp.co', bucket: 'bitehaus-bucket', targets: 'Web', status: 'Pending' }
                        ].map((m, idx) => (
                          <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                            <td style={{ padding: '0.75rem 0.5rem', fontWeight: 600 }}>{m.name}</td>
                            <td style={{ padding: '0.75rem 0.5rem', color: 'var(--text-secondary)' }}>{m.email}</td>
                            <td style={{ padding: '0.75rem 0.5rem', fontFamily: 'monospace' }}>{m.bucket}</td>
                            <td style={{ padding: '0.75rem 0.5rem' }}>{m.targets}</td>
                            <td style={{ padding: '0.75rem 0.5rem' }}>
                              <span className={`badge ${m.status === 'Active' ? 'badge-emerald' : 'badge-orange'}`}>{m.status}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* MARKETING: Push Campaigns Panel */}
              {userRole === 'marketing' && activeTab === 'mktg_campaigns' && (
                <div className="glass-panel animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Push Notification Campaigns</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Schedule and trigger push notifications to all users across Android and iOS apps.</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Notification Title</label>
                      <input type="text" value={broadcastTitle} onChange={(e) => setBroadcastTitle(e.target.value)} style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.9rem' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Notification Body Message</label>
                      <textarea value={broadcastBody} onChange={(e) => setBroadcastBody(e.target.value)} rows="3" style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.9rem' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Target Audience Segment</label>
                      <select value={broadcastSegment} onChange={(e) => setBroadcastSegment(e.target.value)} style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.9rem' }}>
                        <option value="All Customers">All Customers</option>
                        <option value="Incomplete Checkouts">Incomplete Checkouts</option>
                        <option value="Repeat Buyers">Repeat Buyers</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <button className="btn btn-primary" onClick={() => alert('Push Broadcast queued for transmission!')}>Send Push Broadcast</button>
                  </div>
                </div>
              )}

              {/* MARKETING: WhatsApp Blaster Panel */}
              {userRole === 'marketing' && activeTab === 'mktg_whatsapp' && (
                <div className="glass-panel animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>WhatsApp Cart Blaster</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Re-engage users with abandoned carts by sending automated WhatsApp discount coupons.</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', background: 'rgba(16, 185, 129, 0.05)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(16,185,129,0.1)' }}>
                    <div style={{ fontWeight: 600 }}>Active WhatsApp template:</div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      "Hi [Customer Name], we noticed you left items in your cart. Use code <strong>CART10</strong> on our app to get 10% off. Shop now!"
                    </p>
                  </div>

                  <div>
                    <button className="btn btn-primary" onClick={() => alert('WhatsApp Cart recovery blast initiated!')}>Start WhatsApp Blast (24 targets)</button>
                  </div>
                </div>
              )}

              {/* TECH SUPPORT: Tickets Queue Panel */}
              {userRole === 'support' && activeTab === 'support_tickets' && (
                <div className="glass-panel animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Support Tickets Management</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Review, assign, and resolve developer compile errors or asset configuration issues.</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {supportTickets.map((t) => (
                      <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '10px', background: '#fff' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontWeight: 700 }}>{t.id}</span>
                            <span className={`badge ${t.priority === 'High' ? 'badge-red' : 'badge-yellow'}`}>{t.priority}</span>
                          </div>
                          <div style={{ fontSize: '0.9rem', fontWeight: 600, marginTop: '0.25rem' }}>{t.subject}</div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Client: {t.client}</span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <span className={`badge ${t.status === 'Open' ? 'badge-orange' : t.status === 'In Progress' ? 'badge-blue' : 'badge-emerald'}`}>{t.status}</span>
                          {t.status !== 'Resolved' && (
                            <button className="btn btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }} onClick={() => {
                              setSupportTickets(supportTickets.map(ticket => ticket.id === t.id ? { ...ticket, status: ticket.status === 'Open' ? 'In Progress' : 'Resolved' } : ticket));
                            }}>
                              Progress
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STANDARD USER: Setup Wizard */}
              {userRole === 'user' && activeTab === 'wizard' && (
                <div className="glass-panel animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>30-Minute Shop Setup Wizard</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                      Quickly configure your store vertical, name, themes, and deploy targets.
                    </p>
                  </div>

                  {/* Wizard Step Indicators */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', background: 'rgba(15,23,42,0.02)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                    {[
                      { step: 1, title: 'Business Type', desc: 'Define your industry vertical' },
                      { step: 2, title: 'Brand & Customization', desc: 'Name, colors, typography' },
                      { step: 3, title: 'Publish Channels', desc: 'Deploy app, site & CRM' }
                    ].map((item) => (
                      <div key={item.step} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', opacity: wizardStep === item.step ? 1 : 0.6 }}>
                        <div style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          background: wizardStep >= item.step ? 'linear-gradient(135deg, var(--accent-orange), var(--accent-yellow))' : 'rgba(15,23,42,0.05)',
                          color: wizardStep >= item.step ? '#fff' : 'var(--text-secondary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 600,
                          fontSize: '0.85rem',
                          border: wizardStep === item.step ? '2px solid var(--accent-orange)' : 'none'
                        }}>
                          {wizardStep > item.step ? <Check size={16} /> : item.step}
                        </div>
                        <div>
                          <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.title}</div>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Step Contents */}
                  {wizardStep === 1 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Select Business Vertical</h3>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                        {businessTypes.map((type) => (
                          <div 
                            key={type.id} 
                            className="glass-panel glass-card-interactive"
                            onClick={() => setSelectedBusiness(type)}
                            style={{
                              border: selectedBusiness.id === type.id ? '2px solid var(--accent-orange)' : '1px solid var(--border-color)',
                              boxShadow: selectedBusiness.id === type.id ? 'var(--glow-shadow)' : 'none'
                            }}
                          >
                            <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>
                              {type.id === 'fashion' && '🧥'}
                              {type.id === 'grocery' && '🥑'}
                              {type.id === 'restaurant' && '🍔'}
                              {type.id === 'electronics' && '🎧'}
                            </div>
                            <h4 style={{ fontWeight: 600, fontSize: '1rem', marginBottom: '0.25rem' }}>{type.name}</h4>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{type.description}</p>
                          </div>
                        ))}
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                        <button className="btn btn-primary" onClick={() => setWizardStep(2)}>
                          Continue to Customization <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  )}

                  {wizardStep === 2 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Customize Brand Elements</h3>
                      
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                          <div>
                            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Brand / Store Name</label>
                            <input type="text" value={brandName} onChange={(e) => setBrandName(e.target.value)} style={{ width: '100%', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '0.6rem 0.8rem', fontSize: '0.9rem' }} />
                          </div>

                          <div>
                            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Primary Theme Color</label>
                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                              <input type="color" value={brandColor} onChange={(e) => setBrandColor(e.target.value)} style={{ border: 'none', width: '40px', height: '40px', borderRadius: '8px', cursor: 'pointer', background: 'transparent' }} />
                              <span style={{ fontSize: '0.85rem', fontFamily: 'monospace' }}>{brandColor}</span>
                            </div>
                          </div>

                          <div>
                            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Typography Style</label>
                            <select value={fontFamily} onChange={(e) => setFontFamily(e.target.value)} style={{ width: '100%', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '0.6rem 0.8rem', fontSize: '0.9rem' }}>
                              <option value="'Inter', sans-serif">Inter (Modern & Clean)</option>
                              <option value="'Outfit', sans-serif">Outfit (Tech & Premium)</option>
                              <option value="'Space Grotesk', sans-serif">Space Grotesk (Bold & Dynamic)</option>
                            </select>
                          </div>

                          <div>
                            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Corner Radius: <strong>{borderRadius}px</strong></label>
                            <input type="range" min="0" max="24" value={borderRadius} onChange={(e) => setBorderRadius(Number(e.target.value))} style={{ width: '100%', cursor: 'pointer' }} />
                          </div>
                        </div>

                        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '1rem', background: 'rgba(15,23,42,0.01)' }}>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>LIVE THEME PREVIEW</span>
                          
                          <div style={{
                            background: '#ffffff',
                            borderRadius: `${borderRadius}px`,
                            padding: '1.5rem',
                            width: '80%',
                            color: '#0f172a',
                            fontFamily: fontFamily,
                            boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
                            textAlign: 'center',
                            border: '1px solid var(--border-color)'
                          }}>
                            <div style={{ fontWeight: 800, fontSize: '1.2rem', color: brandColor, marginBottom: '0.25rem' }}>{brandName}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>{selectedBusiness.tagline}</div>
                            <button style={{ background: brandColor, color: '#ffffff', border: 'none', padding: '0.5rem 1rem', borderRadius: `${borderRadius / 1.5}px`, fontSize: '0.8rem', fontWeight: 600 }}>Shop Collection</button>
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                        <button className="btn btn-secondary" onClick={() => setWizardStep(1)}>Back</button>
                        <button className="btn btn-primary" onClick={() => setWizardStep(3)}>Continue to Publish Channels <ArrowRight size={16} /></button>
                      </div>
                    </div>
                  )}

                  {wizardStep === 3 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Select Publishing Target Channels</h3>
                      
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                        {[
                          { id: 'web', title: 'Desktop / Mobile Web', desc: 'Fully optimized HTML/PWA storefront.', active: true },
                          { id: 'android', title: 'Android App Bundle', desc: 'Direct-to-store publishing format.', active: true },
                          { id: 'ios', title: 'Apple iOS App Store', desc: 'Swift native rendering wrapper.', active: true }
                        ].map((ch) => (
                          <div key={ch.id} className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{ch.title}</span>
                              <input type="checkbox" defaultChecked={ch.active} style={{ cursor: 'pointer' }} />
                            </div>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{ch.desc}</p>
                          </div>
                        ))}
                      </div>

                      {isBuilding ? (
                        <div className="glass-panel" style={{ marginTop: '1.5rem', background: 'rgba(15,23,42,0.01)', padding: '2rem', textAlign: 'center' }}>
                          <div style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                            <RefreshCw className="animate-spin" size={18} style={{ animation: 'spin 1.5s linear infinite' }} />
                            <span>AI Engine Orchestrating Channels...</span>
                          </div>
                          <div style={{ background: 'rgba(0,0,0,0.05)', height: '8px', borderRadius: '4px', overflow: 'hidden', width: '300px', margin: '1rem auto' }}>
                            <div style={{ height: '100%', background: 'linear-gradient(90deg, var(--accent-orange), var(--accent-yellow))', width: `${buildProgress}%`, transition: 'width 0.2s ease' }} />
                          </div>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Scaffolding database models, rendering themes and exporting App Bundles...</span>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                          <button className="btn btn-secondary" onClick={() => setWizardStep(2)}>Back</button>
                          <button className="btn btn-primary" onClick={() => {
                            setIsBuilding(true);
                            setBuildProgress(0);
                            const interval = setInterval(() => {
                              setBuildProgress(prev => {
                                if (prev >= 100) {
                                  clearInterval(interval);
                                  setTimeout(() => {
                                    setIsBuilding(false);
                                    setActiveTab('builder');
                                  }, 600);
                                  return 100;
                                }
                                return prev + 10;
                              });
                            }, 200);
                          }} style={{ gap: '0.5rem' }}>
                            <Sparkles size={18} /> Launch Omnichannel Engine
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* STANDARD USER: Visual Customizer */}
              {userRole === 'user' && activeTab === 'builder' && (
                <div className="animate-fade-in dashboard-grid" style={{ height: 'calc(100vh - 160px)' }}>
                  {/* Left Control Column */}
                  <div className="col-4 glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', overflowY: 'auto', backgroundColor: '#fff' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Visual Customizer</h3>

                    <div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Layout Elements</span>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {Object.keys(visibleComponents).map((comp) => (
                          <label key={comp} style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '0.6rem 0.8rem',
                            background: 'rgba(15,23,42,0.02)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '0.85rem'
                          }}>
                            <span style={{ textTransform: 'capitalize' }}>{comp} Section</span>
                            <input 
                              type="checkbox" 
                              checked={visibleComponents[comp]} 
                              onChange={() => setVisibleComponents({ ...visibleComponents, [comp]: !visibleComponents[comp] })}
                            />
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Style Customizer</span>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>Primary Theme Color</span>
                          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <input type="color" value={brandColor} onChange={(e) => setBrandColor(e.target.value)} style={{ border: 'none', width: '32px', height: '32px', borderRadius: '4px', cursor: 'pointer', background: 'transparent' }} />
                            <span style={{ fontSize: '0.8rem', fontFamily: 'monospace' }}>{brandColor}</span>
                          </div>
                        </div>

                        <div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>Corner Radius ({borderRadius}px)</span>
                          <input type="range" min="0" max="24" value={borderRadius} onChange={(e) => setBorderRadius(Number(e.target.value))} style={{ width: '100%' }} />
                        </div>
                      </div>
                    </div>

                    <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: '1rem' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Deployment Operations</span>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button className="btn btn-secondary" style={{ flex: 1, padding: '0.5rem', fontSize: '0.8rem' }} onClick={() => alert('Source code bundle prepared. Downloading freshmart_site.zip...')}>
                            <Download size={14} /> Download ZIP
                          </button>
                          <button className="btn btn-primary" style={{ flex: 1, padding: '0.5rem', fontSize: '0.8rem' }} onClick={handleFtpDeploy} disabled={ftpDeploying}>
                            {ftpDeploying ? 'Deploying...' : 'FTP Publish'}
                          </button>
                        </div>
                        
                        <div style={{ background: 'rgba(15,23,42,0.02)', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.75rem' }}>
                          <div style={{ fontWeight: 600, marginBottom: '0.4rem' }}>FTP Server Settings</div>
                          <input type="text" placeholder="FTP Host" value={ftpHost} onChange={(e) => setFtpHost(e.target.value)} style={{ width: '100%', padding: '0.3rem', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '0.75rem', marginBottom: '0.25rem' }} />
                          <input type="text" placeholder="FTP User" value={ftpUser} onChange={(e) => setFtpUser(e.target.value)} style={{ width: '100%', padding: '0.3rem', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '0.75rem' }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Canvas View Frame */}
                  <div className="col-8 glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', justifyContent: 'flex-start', background: 'rgba(15,23,42,0.01)' }}>
                    <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className={`btn ${previewMode === 'web' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setPreviewMode('web')} style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                          <Globe size={14} /> Desktop Web View
                        </button>
                        <button className={`btn ${previewMode === 'mobile' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setPreviewMode('mobile')} style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                          <Smartphone size={14} /> Mobile App View
                        </button>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => alert('Triggering Codemagic build pipelines for iOS (IPA) & Android (APK/AAB)...')}>
                          Trigger App Builds (Codemagic)
                        </button>
                      </div>
                    </div>

                    <div style={{ flex: 1, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', overflowY: 'auto' }}>
                      {previewMode === 'web' ? (
                        <div className="web-frame" style={{ width: '100%', fontFamily: fontFamily }}>
                          <div className="web-header-bar">
                            <div style={{ display: 'flex', gap: '4px' }}>
                              <div className="web-dot" style={{ backgroundColor: '#f87171' }}></div>
                              <div className="web-dot" style={{ backgroundColor: '#fbbf24' }}></div>
                              <div className="web-dot" style={{ backgroundColor: '#34d399' }}></div>
                            </div>
                            <div className="web-address-bar">https://{brandName.toLowerCase().replace(/\s+/g, '')}.quikapp.shop</div>
                          </div>

                          <div style={{ padding: '0 0 2rem 0' }}>
                            {/* Announcement */}
                            {visibleComponents.announcement && (
                              <div style={{ background: brandColor, color: '#fff', textAlign: 'center', padding: '0.4rem', fontSize: '0.75rem', fontWeight: 600 }}>
                                🛍️ Promo Code: <strong>WELCOME10</strong> for 10% off.
                              </div>
                            )}

                            {/* Header */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', borderBottom: '1px solid #e2e8f0', background: '#fff' }}>
                              <strong style={{ fontSize: '1.1rem', color: brandColor }}>{brandName}</strong>
                              <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.85rem', fontWeight: 500, color: '#475569' }}>
                                <span>Home</span>
                                <span>Shop All</span>
                                <span>Collections</span>
                              </div>
                              <span style={{ fontSize: '0.85rem' }}>Cart (0)</span>
                            </div>

                            {/* Hero */}
                            {visibleComponents.hero && (
                              <div style={{ background: `linear-gradient(135deg, ${brandColor}10, ${brandColor}05)`, padding: '3.5rem 2rem', textAlign: 'center' }}>
                                <h4 style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a' }}>{brandName}</h4>
                                <p style={{ color: '#475569', fontSize: '0.95rem', marginTop: '0.25rem' }}>{selectedBusiness.tagline}</p>
                              </div>
                            )}

                            {/* Products */}
                            {visibleComponents.products && (
                              <div style={{ padding: '1.5rem 2rem' }}>
                                <h5 style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase' }}>Our Products</h5>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '1rem' }}>
                                  {products.map(p => (
                                    <div key={p.id} style={{ border: '1px solid #e2e8f0', borderRadius: `${borderRadius}px`, padding: '0.75rem', background: '#fff', textAlign: 'center' }}>
                                      <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{p.image}</div>
                                      <div style={{ fontWeight: 600, fontSize: '0.8rem' }}>{p.name}</div>
                                      <div style={{ fontSize: '0.8rem', color: brandColor, fontWeight: 700 }}>₹{p.price}</div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="phone-frame">
                          <div className="phone-notch"></div>
                          <div className="phone-screen" style={{ fontFamily: fontFamily }}>
                            {visibleComponents.announcement && (
                              <div style={{ background: brandColor, color: '#fff', textAlign: 'center', padding: '0.25rem', fontSize: '0.65rem' }}>
                                Code <strong>WELCOME10</strong>
                              </div>
                            )}
                            <div style={{ padding: '0.75rem 0.25rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ fontWeight: 700, color: brandColor }}>{brandName}</span>
                              <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>App Active</span>
                            </div>
                            <div style={{ padding: '1rem', marginTop: '1rem', background: `${brandColor}10`, borderRadius: '12px', textAlign: 'center' }}>
                              <div style={{ fontWeight: 800, fontSize: '1rem' }}>{brandName}</div>
                              <p style={{ fontSize: '0.7rem', color: '#475569' }}>{selectedBusiness.tagline}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* STANDARD USER: Products */}
              {userRole === 'user' && activeTab === 'products' && (
                <div className="glass-panel animate-fade-in dashboard-grid">
                  <div className="col-8" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Products Catalog</h3>
                    <div style={{ overflowX: 'auto' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                        <thead>
                          <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                            <th style={{ padding: '0.5rem' }}>Item</th>
                            <th style={{ padding: '0.5rem' }}>Name</th>
                            <th style={{ padding: '0.5rem' }}>Category</th>
                            <th style={{ padding: '0.5rem' }}>Stock</th>
                            <th style={{ padding: '0.5rem' }}>Price</th>
                            <th style={{ padding: '0.5rem', textAlign: 'right' }}>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {products.map((p) => (
                            <tr key={p.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                              <td style={{ padding: '0.5rem', fontSize: '1.5rem' }}>{p.image}</td>
                              <td style={{ padding: '0.5rem', fontWeight: 600 }}>{p.name}</td>
                              <td style={{ padding: '0.5rem', color: 'var(--text-secondary)' }}>{p.category}</td>
                              <td style={{ padding: '0.5rem' }}>
                                <span className={`badge ${p.stock < 15 ? 'badge-red' : 'badge-emerald'}`}>{p.stock} units</span>
                              </td>
                              <td style={{ padding: '0.5rem', fontWeight: 700 }}>₹{p.price}</td>
                              <td style={{ padding: '0.5rem', textAlign: 'right' }}>
                                <button className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => handleGenerateAIDescription(p)}>
                                  <Sparkles size={12} /> AI Assist
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="col-4 glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                      <Sparkles size={16} color="var(--accent-orange)" />
                      <h4 style={{ fontWeight: 700 }}>AI Studio Assistant</h4>
                    </div>

                    {aiProduct ? (
                      <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Product: {aiProduct.name}</span>
                        </div>
                        {aiLoading ? (
                          <div style={{ textAlign: 'center', padding: '1rem' }}><RefreshCw className="animate-spin" size={16} /></div>
                        ) : (
                          <>
                            <textarea value={generatedDescription} onChange={(e) => setGeneratedDescription(e.target.value)} rows="4" style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.8rem' }} />
                            <button className="btn btn-primary" style={{ width: '100%', padding: '0.4rem' }} onClick={handleApplyAiText}>Apply to Store</button>
                          </>
                        )}
                      </div>
                    ) : (
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Click "AI Assist" to generate dynamic copy for catalog items.</span>
                    )}
                  </div>
                </div>
              )}

              {/* STANDARD USER: Orders */}
              {userRole === 'user' && activeTab === 'orders' && (
                <div className="glass-panel animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Active Dispatch Board</h3>
                  {orders.map((ord) => (
                    <div key={ord.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '10px' }}>
                      <div>
                        <div style={{ fontWeight: 700 }}>{ord.id} - {ord.customer}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{ord.items}</div>
                      </div>
                      <span className="badge badge-orange">{ord.status}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* STANDARD USER: Automation */}
              {userRole === 'user' && activeTab === 'automation' && (
                <div className="glass-panel animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Automation Engines</h3>
                  {automationRules.map((rule) => (
                    <div key={rule.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '10px' }}>
                      <span>IF {rule.trigger} ➔ THEN {rule.action}</span>
                      <input type="checkbox" checked={rule.active} onChange={() => setAutomationRules(automationRules.map(r => r.id === rule.id ? { ...r, active: !r.active } : r))} />
                    </div>
                  ))}
                </div>
              )}

            </main>
          </div>
        </>
      )}
    </div>
  );
}

// Utility to cleanly assign font families in styles
function varFont(name) {
  if (name === 'outfit') return 'var(--font-outfit)';
  if (name === 'space') return 'var(--font-space)';
  return 'var(--font-inter)';
}
