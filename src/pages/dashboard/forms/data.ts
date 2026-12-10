import type { ArchLayer, ErpModule, Experience, Principle, Profile, SkillGroup, Stat } from './types'

// Page content (texts as { pt, en }).

export const profile: Profile = {
  name: 'JP Mota',
  // Gravatar (SHA-256 of the email); d=404 makes a missing photo fall back to initials
  avatarUrl: 'https://gravatar.com/avatar/e84d460fe67377bf23bc97247f994eb0f7a428f6588090b5928767294c8d0e7e?s=192&d=404',
  role: { pt: 'Desenvolvedor Full Stack · foco em back end', en: 'Full Stack Developer · back-end focus' },
  summary: {
    pt: 'Construo e mantenho um ERP para parques e hotéis: microsserviços .NET com filas, jobs agendados e integração em tempo real com catracas, leitores faciais e PDVs.',
    en: 'I build and maintain an ERP for parks and hotels: .NET microservices with queues, scheduled jobs and real-time integration with turnstiles, face readers and POS terminals.',
  },
  location: { pt: 'Brasil', en: 'Brazil' },
  timezone: 'UTC−3',
  languages: { pt: 'PT nativo · EN intermediário', en: 'Portuguese (native) · English (intermediate)' },
}

export const erpModules: ErpModule[] = [
  { id: 'access', icon: 'access', name: { pt: 'Controle de acesso', en: 'Access control' }, description: { pt: 'Catracas e regras de entrada', en: 'Turnstiles and entry rules' } },
  { id: 'face', icon: 'face', name: { pt: 'Biometria facial', en: 'Face biometrics' }, description: { pt: 'Identificação por leitor facial', en: 'Identification by face reader' } },
  { id: 'pos', icon: 'pos', name: { pt: 'Vendas em PDV', en: 'POS sales' }, description: { pt: 'Frente de caixa rápida e estável', en: 'Fast, reliable checkout' } },
  { id: 'stock', icon: 'stock', name: { pt: 'Estoque', en: 'Inventory' }, description: { pt: 'Entradas, saídas e saldos', en: 'Stock in, stock out, balances' } },
  { id: 'titles', icon: 'titles', name: { pt: 'Gestão de títulos', en: 'Payables & receivables' }, description: { pt: 'Contas a pagar e a receber', en: 'Bills to pay and to collect' } },
  { id: 'guests', icon: 'guests', name: { pt: 'Gestão de hóspedes', en: 'Guest management' }, description: { pt: 'Cadastro, check-in e estadias', en: 'Profiles, check-in and stays' } },
  { id: 'finance', icon: 'finance', name: { pt: 'Financeiro', en: 'Finance' }, description: { pt: 'Fluxo de caixa e conciliação', en: 'Cash flow and reconciliation' } },
  { id: 'hr', icon: 'hr', name: { pt: 'RH', en: 'HR' }, description: { pt: 'Colaboradores e escalas', en: 'Staff and shifts' } },
]

export const stats: Stat[] = [
  { id: 'modules', value: String(erpModules.length), label: { pt: 'módulos do ERP em que atuo', en: 'ERP modules I work on' } },
  { id: 'services', value: '5+', label: { pt: 'microsserviços com filas RabbitMQ', en: 'microservices with RabbitMQ queues' } },
  { id: 'uptime', value: '24/7', label: { pt: 'integração com dispositivos físicos', en: 'integration with physical devices' } },
  { id: 'years', value: '3+', label: { pt: 'anos de experiência', en: 'years of experience' } },
]

export const architecture: ArchLayer[] = [
  {
    id: 'devices',
    title: { pt: 'Dispositivos', en: 'Devices' },
    nodes: [
      { id: 'turnstile', icon: 'access', label: { pt: 'Catracas', en: 'Turnstiles' }, detail: { pt: 'Controle de acesso', en: 'Access control' } },
      { id: 'face', icon: 'face', label: { pt: 'Biometria facial', en: 'Face biometrics' }, detail: { pt: 'Leitores faciais', en: 'Face readers' } },
      { id: 'pos', icon: 'pos', label: { pt: 'PDVs', en: 'POS terminals' }, detail: { pt: 'Frente de caixa', en: 'Checkout' } },
    ],
  },
  {
    id: 'services',
    title: { pt: 'Serviços', en: 'Services' },
    nodes: [
      { id: 'api', icon: 'api', isEntry: true, label: { pt: 'ASP.NET Core API', en: 'ASP.NET Core API' }, detail: { pt: 'Clean Architecture', en: 'Clean Architecture' } },
      { id: 'microservices', icon: 'microservices', label: { pt: 'Microsserviços', en: 'Microservices' }, detail: { pt: 'Domínios isolados', en: 'Isolated domains' } },
    ],
  },
  {
    id: 'messaging',
    title: { pt: 'Mensageria & jobs', en: 'Messaging & jobs' },
    nodes: [
      { id: 'hangfire', icon: 'clock', label: { pt: 'Hangfire', en: 'Hangfire' }, detail: { pt: 'Jobs agendados', en: 'Scheduled jobs' } },
      { id: 'rabbitmq', icon: 'queue', label: { pt: 'RabbitMQ', en: 'RabbitMQ' }, detail: { pt: 'Filas e retentativas', en: 'Queues and retries' } },
    ],
  },
  {
    id: 'data',
    title: { pt: 'Dados', en: 'Data' },
    nodes: [{ id: 'sql', icon: 'database', label: { pt: 'SQL + EF Core', en: 'SQL + EF Core' }, detail: { pt: 'Persistência', en: 'Persistence' } }],
  },
]

export const skillGroups: SkillGroup[] = [
  { id: 'backend', title: { pt: 'Back end', en: 'Back end' }, core: ['C#', '.NET', 'Entity Framework', 'RabbitMQ', 'Hangfire'], other: ['REST', { pt: 'Microsserviços', en: 'Microservices' }, 'SQL'] },
  { id: 'frontend', title: { pt: 'Front end', en: 'Front end' }, core: ['React', 'JavaScript'], other: ['TypeScript', 'MUI', 'Tailwind'] },
  { id: 'infra', title: { pt: 'Infra', en: 'Infra' }, core: ['Docker', 'Linux'], other: [{ pt: 'Escalabilidade horizontal', en: 'Horizontal scaling' }, { pt: 'Alta disponibilidade', en: 'High availability' }] },
  { id: 'practices', title: { pt: 'Práticas', en: 'Practices' }, core: ['Clean Architecture', 'OWASP'], other: [{ pt: 'Design de produto', en: 'Product design' }, 'UX'] },
]

export const experiences: Experience[] = [
  {
    id: 'erp',
    company: 'Tsplus Tecnologia',
    role: { pt: 'Desenvolvedor Full Stack', en: 'Full Stack Developer' },
    period: { pt: 'mar 2025 — hoje', en: 'Mar 2025 — present' },
    current: true,
    description: {
      pt: 'Responsável por controle de acesso, PDV, estoque, títulos, hóspedes, financeiro, RH e integração com biometria facial.',
      en: 'Responsible for access control, POS, inventory, payables and receivables, guests, finance, HR and the face-biometrics integration.',
    },
    tags: ['C#', 'EF Core', 'RabbitMQ', 'Hangfire', 'Docker', 'React'],
  },
]

export const principles: Principle[] = [
  { id: 'clean', title: { pt: 'Clean Architecture', en: 'Clean Architecture' }, description: { pt: 'Domínio no centro, dependências para dentro.', en: 'Domain at the center, dependencies pointing in.' } },
  { id: 'owasp', title: { pt: 'Segurança OWASP', en: 'OWASP security' }, description: { pt: 'Segurança desde o desenho.', en: 'Security from the first sketch.' } },
  { id: 'ux', title: { pt: 'UX para uso diário', en: 'UX for daily use' }, description: { pt: 'Sistemas usados 8h por dia, sem atrito.', en: 'Systems used 8 hours a day, without friction.' } },
  { id: 'ha', title: { pt: 'Alta disponibilidade', en: 'High availability' }, description: { pt: 'Filas, retentativas e tolerância a falhas.', en: 'Queues, retries and fault tolerance.' } },
]
