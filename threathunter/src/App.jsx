import React, { useState, useMemo, useEffect } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Shield, AlertTriangle, Activity, Globe, Search, Filter, Download, RefreshCw, ExternalLink, CheckCircle, XCircle, Clock, TrendingUp, Zap, Lock, Unlock, Eye, AlertCircle, Terminal, Map, Network, FileText, Server, Cpu, Target, Code, Database, Wifi, WifiOff, Image, Award, Menu, X, Settings, User, LogIn, UserPlus, Moon, Sun, Share2, Printer, Copy, BookOpen, HelpCircle, Key, Wrench, Hash, Link as LinkIcon, MapPin } from 'lucide-react';

// Mock data
const suspiciousDomains = [
  { 
    domain: 'paypa1-secure-login.com', 
    risk: 'critical', 
    status: 'online', 
    registered: '2024-01-05',
    daysOld: 3,
    tld: '.com',
    similarity: 'paypal.com',
    threat: 'Phishing',
    hits: 847,
    ip: '185.220.101.45',
    country: 'RU',
    vtScore: '42/89',
    ssl: 'self-signed',
    ports: [80, 443, 8080],
    screenshot: true
  },
  { 
    domain: 'microsofft-verify.net', 
    risk: 'high', 
    status: 'online', 
    registered: '2024-01-04',
    daysOld: 4,
    tld: '.net',
    similarity: 'microsoft.com',
    threat: 'Credential Harvesting',
    hits: 634,
    ip: '45.142.212.67',
    country: 'CN',
    vtScore: '38/89',
    ssl: 'expired',
    ports: [80, 443],
    screenshot: true
  },
  { 
    domain: 'secure-bank0famerica.org', 
    risk: 'critical', 
    status: 'down', 
    registered: '2024-01-03',
    daysOld: 5,
    tld: '.org',
    similarity: 'bankofamerica.com',
    threat: 'Banking Fraud',
    hits: 921,
    ip: '91.234.56.12',
    country: 'UA',
    vtScore: '56/89',
    ssl: 'none',
    ports: [80],
    screenshot: false
  },
  { 
    domain: 'amazn-delivery-tracking.com', 
    risk: 'medium', 
    status: 'online', 
    registered: '2024-01-06',
    daysOld: 2,
    tld: '.com',
    similarity: 'amazon.com',
    threat: 'Phishing',
    hits: 412,
    ip: '172.67.34.89',
    country: 'US',
    vtScore: '12/89',
    ssl: 'valid',
    ports: [443],
    screenshot: true
  },
];

const threatOrigins = [
  { country: 'RU', code: 'RU', threats: 1247, lat: 61.52, lon: 105.31 },
  { country: 'CN', code: 'CN', threats: 1089, lat: 35.86, lon: 104.19 },
  { country: 'UA', code: 'UA', threats: 834, lat: 48.37, lon: 31.16 },
  { country: 'BR', code: 'BR', threats: 623, lat: -14.23, lon: -51.92 },
  { country: 'US', code: 'US', threats: 512, lat: 37.09, lon: -95.71 },
];

const recentCVEs = [
  { id: 'CVE-2024-0001', severity: 'critical', score: 9.8, title: 'Apache Log4j RCE', affected: 'Log4j 2.x', exploited: true },
  { id: 'CVE-2024-0002', severity: 'high', score: 8.1, title: 'OpenSSL Buffer Overflow', affected: 'OpenSSL 3.x', exploited: false },
  { id: 'CVE-2024-0003', severity: 'critical', score: 9.9, title: 'WordPress Auth Bypass', affected: 'WP <6.4', exploited: true },
  { id: 'CVE-2024-0004', severity: 'medium', score: 6.5, title: 'nginx Path Traversal', affected: 'nginx 1.24', exploited: false },
];

const attackVectors = [
  { name: 'Email Phishing', value: 3421, color: '#ef4444' },
  { name: 'Malicious Ads', value: 2134, color: '#f97316' },
  { name: 'SEO Poisoning', value: 1876, color: '#eab308' },
  { name: 'Social Media', value: 1234, color: '#8b5cf6' },
  { name: 'SMS/Smishing', value: 876, color: '#ec4899' },
];

const generateLiveLogs = () => {
  const actions = [
    '🔍 Scanning domain: suspicious-site.xyz',
    '⚠️  Threat detected: Phishing attempt blocked',
    '🛡️  RDAP lookup completed for 23 domains',
    '📊 VirusTotal scan: 34/89 engines flagged',
    '🌐 DNS resolution: Malicious IP identified',
    '🔒 SSL certificate invalid: Self-signed detected',
    '⚡ Port scan: Open ports 80, 443, 8080 found',
    '🎯 Brand impersonation: 94% similarity to PayPal',
    '📧 Email campaign detected: 2,341 recipients',
    '🚨 C2 server activity: Beaconing detected',
  ];
  
  return Array.from({ length: 15 }, () => ({
    id: Math.random(),
    timestamp: new Date().toLocaleTimeString('es-ES'),
    message: actions[Math.floor(Math.random() * actions.length)]
  }));
};

const TopNavigation = ({ activeSection, setActiveSection, setShowAuthModal, setToolsOpen }) => {
  return (
    <div className="bg-zinc-900/80 backdrop-blur-xl border-b border-zinc-800 sticky top-0 z-50">
      <div className="max-w-[1800px] mx-auto px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">ThreatHunter</span>
            </div>
            
            <nav className="flex items-center gap-1">
              {['dashboard', 'tools', 'api', 'docs', 'faq'].map((section) => (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeSection === section
                      ? 'bg-zinc-800 text-white'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setToolsOpen(true)}
              className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
            >
              <Wrench className="w-5 h-5 text-zinc-400" />
            </button>
            <button className="p-2 hover:bg-zinc-800 rounded-lg transition-colors">
              <Settings className="w-5 h-5 text-zinc-400" />
            </button>
            <button 
              onClick={() => setShowAuthModal('login')}
              className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              Login
            </button>
            <button 
              onClick={() => setShowAuthModal('signup')}
              className="px-4 py-2 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ToolsSidebar = ({ isOpen, onClose, setActiveTool }) => {
  const tools = [
    { id: 'whois', name: 'WHOIS Lookup', icon: Globe, desc: 'Consulta información de registro' },
    { id: 'dns', name: 'DNS Checker', icon: Server, desc: 'Resolución de dominios' },
    { id: 'ssl', name: 'SSL Verifier', icon: Lock, desc: 'Validación de certificados' },
    { id: 'ports', name: 'Port Scanner', icon: Wifi, desc: 'Escaneo de puertos' },
    { id: 'rdap', name: 'RDAP Query', icon: Database, desc: 'Consultas RDAP' },
    { id: 'geo', name: 'IP Geolocation', icon: MapPin, desc: 'Ubicación de IPs' },
    { id: 'hash', name: 'Hash Checker', icon: Hash, desc: 'Verificación de hashes' },
    { id: 'url', name: 'URL Tools', icon: LinkIcon, desc: 'Encoder/Decoder' },
  ];
  
  if (!isOpen) return null;
  
  return (
    <>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" onClick={onClose}></div>
      <div className="fixed right-0 top-0 bottom-0 w-96 bg-zinc-900 border-l border-zinc-800 z-50 overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Security Tools</h2>
            <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-lg transition-colors">
              <X className="w-5 h-5 text-zinc-400" />
            </button>
          </div>
          
          <div className="space-y-3">
            {tools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => {
                  setActiveTool(tool.id);
                  onClose();
                }}
                className="w-full p-4 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700 rounded-xl transition-all text-left group"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-zinc-900 rounded-lg border border-zinc-700 group-hover:border-zinc-600 transition-colors">
                    <tool.icon className="w-5 h-5 text-zinc-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-medium mb-1">{tool.name}</h3>
                    <p className="text-sm text-zinc-500">{tool.desc}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
                </div>
              </button>
            ))}
          </div>
          
          <div className="mt-8 p-4 bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/20 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-red-400" />
              <span className="text-white font-bold">Premium Tools</span>
            </div>
            <p className="text-sm text-zinc-400 mb-3">Desbloquea herramientas avanzadas y API sin límites</p>
            <button className="w-full px-4 py-2 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white rounded-lg text-sm font-medium transition-colors">
              Upgrade to Pro
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

const ToolModal = ({ tool, onClose }) => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  
  if (!tool) return null;
  
  const handleRun = () => {
    setLoading(true);
    setTimeout(() => {
      const mockResults = {
        whois: `Domain: ${input}\nRegistrar: GoDaddy\nCreated: 2024-01-05\nExpires: 2025-01-05\nStatus: Active`,
        dns: `A Record: 185.220.101.45\nMX Record: mail.${input}\nNS Records: ns1.${input}, ns2.${input}`,
        ssl: `Certificate Valid: Yes\nIssuer: Let's Encrypt\nExpires: 2024-12-31\nSAN: ${input}, www.${input}`,
        ports: `Open Ports:\n80/tcp - HTTP\n443/tcp - HTTPS\n8080/tcp - HTTP-Proxy`,
        rdap: `Handle: ${input}\nRegistrant: Privacy Protected\nStatus: OK\nLast Updated: 2024-01-08`,
        geo: `IP: ${input}\nCountry: Russia\nCity: Moscow\nISP: AS-EXAMPLE\nLatitude: 55.7558\nLongitude: 37.6173`,
        hash: `Hash: ${input}\nAlgorithm: SHA-256\nStatus: Known Malicious\nFirst Seen: 2024-01-01`,
        url: `Decoded URL: https://example.com/page?param=value\nEncoded: https%3A%2F%2Fexample.com%2Fpage%3Fparam%3Dvalue`,
      };
      setResult(mockResults[tool] || 'No results');
      setLoading(false);
    }, 1500);
  };
  
  const toolInfo = {
    whois: { title: 'WHOIS Lookup', placeholder: 'example.com', icon: Globe },
    dns: { title: 'DNS Checker', placeholder: 'domain.com', icon: Server },
    ssl: { title: 'SSL Certificate Verifier', placeholder: 'https://domain.com', icon: Lock },
    ports: { title: 'Port Scanner', placeholder: '192.168.1.1', icon: Wifi },
    rdap: { title: 'RDAP Query', placeholder: 'domain.com', icon: Database },
    geo: { title: 'IP Geolocation', placeholder: '8.8.8.8', icon: MapPin },
    hash: { title: 'Hash Checker', placeholder: 'MD5/SHA256 hash', icon: Hash },
    url: { title: 'URL Encoder/Decoder', placeholder: 'https://example.com', icon: LinkIcon },
  };
  
  const info = toolInfo[tool];
  const Icon = info.icon;
  
  return (
    <>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
          <div className="p-6 border-b border-zinc-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-zinc-800 rounded-lg">
                  <Icon className="w-5 h-5 text-zinc-400" />
                </div>
                <h2 className="text-xl font-bold text-white">{info.title}</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-lg transition-colors">
                <X className="w-5 h-5 text-zinc-400" />
              </button>
            </div>
          </div>
          
          <div className="p-6 space-y-4">
            <div>
              <label className="text-sm text-zinc-400 mb-2 block">Input</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={info.placeholder}
                  className="flex-1 px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-600"
                />
                <button
                  onClick={handleRun}
                  disabled={loading || !input}
                  className="px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 disabled:from-zinc-700 disabled:to-zinc-700 text-white rounded-xl font-medium transition-colors flex items-center gap-2"
                >
                  {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                  Run
                </button>
              </div>
            </div>
            
            {result && (
              <div>
                <label className="text-sm text-zinc-400 mb-2 block">Result</label>
                <div className="p-4 bg-black/50 border border-zinc-800 rounded-xl font-mono text-sm text-zinc-300 whitespace-pre-wrap">
                  {result}
                </div>
                <div className="flex gap-2 mt-3">
                  <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm transition-colors flex items-center gap-2">
                    <Copy className="w-4 h-4" />
                    Copy
                  </button>
                  <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm transition-colors flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Export
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

const AuthModal = ({ type, onClose }) => {
  if (!type) return null;
  
  return (
    <>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>
          <div className="p-6 border-b border-zinc-800">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">
                {type === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-lg transition-colors">
                <X className="w-5 h-5 text-zinc-400" />
              </button>
            </div>
          </div>
          
          <div className="p-6 space-y-4">
            <div>
              <label className="text-sm text-zinc-400 mb-2 block">Email</label>
              <input
                type="email"
                placeholder="tu@email.com"
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-600"
              />
            </div>
            
            <div>
              <label className="text-sm text-zinc-400 mb-2 block">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-600"
              />
            </div>
            
            {type === 'signup' && (
              <div>
                <label className="text-sm text-zinc-400 mb-2 block">Confirmar Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-600"
                />
              </div>
            )}
            
            <button className="w-full px-4 py-3 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white rounded-xl font-medium transition-colors">
              {type === 'login' ? 'Entrar' : 'Crear Cuenta'}
            </button>
            
            <div className="text-center">
              <button 
                onClick={() => onClose()}
                className="text-sm text-zinc-500 hover:text-white transition-colors"
              >
                {type === 'login' ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const APISection = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl">
            <Key className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">API Documentation</h2>
            <p className="text-zinc-500">Integra ThreatHunter en tus aplicaciones</p>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
            <h3 className="text-white font-bold mb-2">GET /api/threats</h3>
            <p className="text-sm text-zinc-400 mb-3">Obtiene lista de amenazas detectadas</p>
            <code className="block p-3 bg-black/50 rounded-lg text-sm text-emerald-400 font-mono">
              curl -H "Authorization: Bearer YOUR_API_KEY"
              https://api.threathunter.io/v1/threats
            </code>
          </div>
          
          <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
            <h3 className="text-white font-bold mb-2">POST /api/scan</h3>
            <p className="text-sm text-zinc-400 mb-3">Escanea un dominio o IP</p>
            <code className="block p-3 bg-black/50 rounded-lg text-sm text-emerald-400 font-mono">
              curl -X POST -d '{JSON.stringify({ domain: "example.com" })}'
              https://api.threathunter.io/v1/scan
            </code>
          </div>
          
          <div className="flex gap-3">
            <button className="flex-1 px-4 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl font-medium transition-colors">
              Ver Documentación Completa
            </button>
            <button className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-xl font-medium transition-colors">
              Obtener API Key
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const DocsSection = () => {
  const docs = [
    { title: 'Getting Started', desc: 'Primeros pasos con ThreatHunter', icon: BookOpen },
    { title: 'Threat Detection', desc: 'Cómo funciona nuestro motor de detección', icon: Shield },
    { title: 'Integration Guide', desc: 'Integra con tus sistemas SIEM', icon: Code },
    { title: 'Best Practices', desc: 'Mejores prácticas de seguridad', icon: Award },
  ];
  
  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {docs.map((doc, idx) => (
          <div key={idx} className="bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-6 hover:border-zinc-700/50 transition-all cursor-pointer group">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-zinc-800 rounded-xl group-hover:bg-zinc-700 transition-colors">
                <doc.icon className="w-6 h-6 text-zinc-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold mb-2">{doc.title}</h3>
                <p className="text-sm text-zinc-500">{doc.desc}</p>
              </div>
              <ExternalLink className="w-5 h-5 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const FAQSection = () => {
  const faqs = [
    {
      q: '¿Qué es ThreatHunter?',
      a: 'ThreatHunter es una plataforma avanzada de detección y análisis de amenazas cibernéticas que monitoriza dominios sospechosos, analiza patrones de ataque y proporciona inteligencia de amenazas en tiempo real.'
    },
    {
      q: '¿Cómo funciona la detección de amenazas?',
      a: 'Utilizamos machine learning, análisis de WHOIS/RDAP, verificación SSL, escaneo de puertos, integración con VirusTotal y correlación con bases de datos de amenazas conocidas para identificar actividad maliciosa.'
    },
    {
      q: '¿Puedo integrar ThreatHunter con mi SIEM?',
      a: 'Sí, ofrecemos API completa y conectores para Splunk, ELK Stack, QRadar y otras plataformas SIEM populares. Consulta nuestra documentación de API para más detalles.'
    },
    {
      q: '¿Qué incluye la versión Pro?',
      a: 'La versión Pro incluye API sin límites de rate, análisis más profundos, alertas en tiempo real, acceso a herramientas avanzadas, soporte prioritario y capacidad de exportación ilimitada.'
    },
  ];
  
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {faqs.map((faq, idx) => (
        <div key={idx} className="bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-6 hover:border-zinc-700/50 transition-all">
          <div className="flex items-start gap-4">
            <HelpCircle className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-white font-bold mb-2">{faq.q}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{faq.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const MetricCard = ({ title, value, change, icon: Icon, severity }) => {
  const severityColors = {
    critical: 'from-red-500/10 to-red-600/5 border-red-500/20 hover:border-red-500/40',
    warning: 'from-amber-500/10 to-amber-600/5 border-amber-500/20 hover:border-amber-500/40',
    success: 'from-emerald-500/10 to-emerald-600/5 border-emerald-500/20 hover:border-emerald-500/40',
    info: 'from-blue-500/10 to-blue-600/5 border-blue-500/20 hover:border-blue-500/40',
  };
  
  return (
    <div className={`group relative bg-gradient-to-br ${severityColors[severity] || severityColors.info} backdrop-blur-xl border rounded-2xl p-6 transition-all duration-300 overflow-hidden`}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className="p-2.5 bg-zinc-900/50 rounded-xl border border-zinc-700/50">
            <Icon className="w-5 h-5 text-zinc-400" />
          </div>
          <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
            severity === 'critical' ? 'bg-red-500/20 text-red-400' :
            severity === 'warning' ? 'bg-amber-500/20 text-amber-400' :
            severity === 'success' ? 'bg-emerald-500/20 text-emerald-400' :
            'bg-blue-500/20 text-blue-400'
          }`}>
            {change > 0 && <TrendingUp className="w-3 h-3" />}
            {Math.abs(change)}%
          </div>
        </div>
        
        <div>
          <p className="text-sm text-zinc-500 font-medium mb-1">{title}</p>
          <p className="text-3xl font-bold text-white mb-3">{typeof value === 'number' ? value.toLocaleString() : value}</p>
        </div>
      </div>
    </div>
  );
};

const DomainRow = ({ domain, risk, status, similarity, threat, ip, country, daysOld }) => {
  const riskColors = {
    critical: 'bg-red-500/10 text-red-400 border-red-500/30',
    high: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
    medium: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    low: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
  };
  
  const [expanded, setExpanded] = useState(false);
  
  return (
    <div className="group bg-zinc-900/30 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-700 transition-all duration-200">
      <div 
        className="p-4 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-bold uppercase ${riskColors[risk]}`}>
              <AlertTriangle className="w-3 h-3" />
              {risk}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-white font-mono font-medium truncate">{domain}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-zinc-500">
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  {similarity}
                </span>
                <span>•</span>
                <span>{threat}</span>
                <span>•</span>
                <span>{ip} ({country})</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${
              status === 'online' 
                ? 'bg-emerald-500/10 text-emerald-400' 
                : 'bg-zinc-800 text-zinc-500'
            }`}>
              {status === 'online' ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
              <span className="text-xs font-medium">{status}</span>
            </div>
            
            <div className="flex items-center gap-1.5 text-xs text-zinc-500">
              <Clock className="w-3 h-3" />
              {daysOld}d
            </div>
          </div>
        </div>
      </div>
      
      {expanded && (
        <div className="px-4 pb-4 pt-2 border-t border-zinc-800">
          <div className="flex gap-2 mt-3">
            <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm rounded-lg transition-colors">
              WHOIS
            </button>
            <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm rounded-lg transition-colors">
              Port Scan
            </button>
            <button className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm rounded-lg transition-colors">
              Report
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const LiveLogFeed = ({ logs }) => {
  return (
    <div className="bg-black/50 backdrop-blur-sm border border-zinc-800 rounded-xl p-4 font-mono text-xs h-[400px] overflow-y-auto">
      <div className="flex items-center gap-2 mb-3 pb-3 border-b border-zinc-800">
        <Terminal className="w-4 h-4 text-emerald-400" />
        <span className="text-emerald-400 font-bold">LIVE THREAT FEED</span>
        <div className="ml-auto flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-zinc-500">Active</span>
        </div>
      </div>
      <div className="space-y-2">
        {logs.map((log) => (
          <div key={log.id} className="text-zinc-400 hover:text-white transition-colors">
            <span className="text-zinc-600">[{log.timestamp}]</span> {log.message}
          </div>
        ))}
      </div>
    </div>
  );
};

const ThreatMap = ({ threats }) => {
  return (
    <div className="relative w-full h-[400px] bg-zinc-950 rounded-xl overflow-hidden border border-zinc-800">
      <div className="absolute inset-0 flex items-center justify-center opacity-20">
        <svg viewBox="0 0 800 400" className="w-full h-full">
          <rect width="800" height="400" fill="#09090b" />
          <path d="M 150 100 L 300 80 L 450 120 L 350 180 L 200 150 Z" fill="#18181b" />
          <path d="M 480 150 L 650 140 L 700 200 L 600 250 L 500 230 Z" fill="#18181b" />
          <path d="M 120 250 L 250 230 L 280 300 L 200 320 Z" fill="#18181b" />
        </svg>
      </div>
      
      <div className="absolute inset-0">
        {threats.map((threat, idx) => {
          const x = ((threat.lon + 180) / 360) * 100;
          const y = ((90 - threat.lat) / 180) * 100;
          
          return (
            <div
              key={idx}
              className="absolute group"
              style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
            >
              <div className="relative">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-ping absolute"></div>
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const CVECard = ({ cve }) => {
  const severityColors = {
    critical: 'bg-red-500/10 border-red-500/30 text-red-400',
    high: 'bg-orange-500/10 border-orange-500/30 text-orange-400',
    medium: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
  };
  
  return (
    <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-4 hover:border-zinc-700 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-white font-mono font-bold">{cve.id}</span>
          {cve.exploited && (
            <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded-full flex items-center gap-1">
              <Zap className="w-3 h-3" />
              Exploited
            </span>
          )}
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${severityColors[cve.severity]}`}>
          {cve.score}
        </span>
      </div>
      <p className="text-sm text-white mb-2">{cve.title}</p>
      <p className="text-xs text-zinc-500">Afecta: {cve.affected}</p>
    </div>
  );
};

export default function CyberDashboard() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [toolsOpen, setToolsOpen] = useState(false);
  const [activeTool, setActiveTool] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [liveLogs, setLiveLogs] = useState(generateLiveLogs());
  
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveLogs(prev => {
        const newLogs = [...prev];
        newLogs.pop();
        const actions = [
          '🔍 Scanning domain: suspicious-site.xyz',
          '⚠️  Threat detected: Phishing attempt blocked',
          '🛡️  RDAP lookup completed for 23 domains',
        ];
        newLogs.unshift({
          id: Math.random(),
          timestamp: new Date().toLocaleTimeString('es-ES'),
          message: actions[Math.floor(Math.random() * actions.length)]
        });
        return newLogs;
      });
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);
  
  const filteredDomains = useMemo(() => {
    if (!searchQuery) return suspiciousDomains;
    return suspiciousDomains.filter(d => 
      d.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.threat.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);
  
  return (
    <div className="min-h-screen bg-black text-white">
      <TopNavigation 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        setShowAuthModal={setShowAuthModal}
        setToolsOpen={setToolsOpen}
      />
      
      <ToolsSidebar 
        isOpen={toolsOpen} 
        onClose={() => setToolsOpen(false)}
        setActiveTool={setActiveTool}
      />
      
      <ToolModal 
        tool={activeTool}
        onClose={() => setActiveTool(null)}
      />
      
      <AuthModal 
        type={showAuthModal}
        onClose={() => setShowAuthModal(null)}
      />
      
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500/10 rounded-full mix-blend-normal filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full mix-blend-normal filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>
      
      <div className="max-w-[1800px] mx-auto p-8">
        {activeSection === 'dashboard' && (
          <>
            <header className="mb-8">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-white to-zinc-500 bg-clip-text text-transparent mb-2">
                Cyber Threat Intelligence
              </h1>
              <p className="text-zinc-500">Plataforma avanzada de detección y análisis de amenazas</p>
            </header>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <MetricCard title="Amenazas Detectadas" value={1247} change={23.4} icon={AlertTriangle} severity="critical" />
              <MetricCard title="Dominios Bloqueados" value={834} change={15.8} icon={Shield} severity="success" />
              <MetricCard title="En Monitorización" value={2156} change={8.9} icon={Globe} severity="info" />
              <MetricCard title="Tasa de Detección" value="94.2%" change={2.3} icon={Zap} severity="success" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="lg:col-span-2 bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-6">Mapa Global de Amenazas</h2>
                <ThreatMap threats={threatOrigins} />
              </div>
              
              <div className="bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-6">Live Feed</h2>
                <LiveLogFeed logs={liveLogs} />
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-6">CVE Monitor</h2>
                <div className="space-y-3">
                  {recentCVEs.map((cve, idx) => (
                    <CVECard key={idx} cve={cve} />
                  ))}
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-6">Vectores de Ataque</h2>
                <div className="space-y-4">
                  {attackVectors.map((vector, idx) => {
                    const total = attackVectors.reduce((sum, v) => sum + v.value, 0);
                    const percentage = (vector.value / total) * 100;
                    
                    return (
                      <div key={idx}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-white">{vector.name}</span>
                          <span className="text-sm font-bold text-white">{vector.value.toLocaleString()}</span>
                        </div>
                        <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full rounded-full transition-all duration-700"
                            style={{ width: `${percentage}%`, backgroundColor: vector.color }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Dominios Sospechosos</h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Buscar..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-zinc-900/50 border border-zinc-800 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-700"
                  />
                </div>
              </div>
              
              <div className="space-y-3">
                {filteredDomains.map((domain, idx) => (
                  <DomainRow key={idx} {...domain} />
                ))}
              </div>
            </div>
          </>
        )}
        
        {activeSection === 'api' && <APISection />}
        {activeSection === 'docs' && <DocsSection />}
        {activeSection === 'faq' && <FAQSection />}
        
        {activeSection === 'tools' && (
          <div className="text-center py-20">
            <Wrench className="w-16 h-16 text-zinc-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Security Tools</h2>
            <p className="text-zinc-500 mb-6">Haz clic en el icono de herramientas en el header</p>
            <button 
              onClick={() => setToolsOpen(true)}
              className="px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-xl font-medium"
            >
              Abrir Tools Panel
            </button>
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}
