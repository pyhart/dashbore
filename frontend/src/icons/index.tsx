// Icons come from the Aurum pack (github.com/Reinhart-py/Svg), "line" style,
// served as one sprite at /icons/aurum.svg. Pack has no generic UI glyphs
// (chevrons, x, check…), so those few are drawn locally below.
import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>

const A = (name: string) => (p: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden {...p}>
    <use href={`/icons/aurum.svg#aurum-${name}`} />
  </svg>
)
const L = (d: string) => (p: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor"
       strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
    <path d={d} />
  </svg>
)

// ── from the Aurum pack ─────────────────────────
export const IconHome     = A('dashboard')
export const IconStudio   = A('calculator')
export const IconAdmin    = A('shield-check')
export const IconPhone    = A('phone')
export const IconSpark    = A('activity')
export const IconSettings = A('settings')
export const IconSearch   = A('search')
export const IconBell     = A('bell')
export const IconUsers    = A('users')
export const IconChart    = A('bar-chart')
export const IconWallet   = A('wallet')
export const IconClock    = A('clock')
export const IconPlus     = A('plus-circle')
export const IconArrowUp  = A('trend-up')
export const IconAlert    = A('alert')
export const IconInfo     = A('info')
export const IconPencil   = A('pencil')
export const IconTrash    = A('trash')
export const IconSync     = A('sync')
export const IconCalc     = A('calculator')
export const IconCoins    = A('coins')
export const IconAddUser  = A('add-contact')
export const IconShield   = A('shield-check')

// ── generic glyphs not in the pack ──────────────
export const IconLogout   = L('M9 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M16 8l4 4-4 4M20 12H9')
export const IconSun      = L('M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19')
export const IconMoon     = L('M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z')
export const IconMenu     = L('M4 6h16M4 12h16M4 18h16')
export const IconCheck    = L('M5 12.5l4.5 4.5L19 7.5')
export const IconX        = L('M6 6l12 12M18 6L6 18')
export const IconChevDown = L('M6 9l6 6 6-6')
export const IconChevUp   = L('M6 15l6-6 6 6')
export const IconMic      = L('M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3')
export const IconMicOff   = L('M4 4l16 16M9 9v3a3 3 0 0 0 5 2M15 10V6a3 3 0 0 0-5.6-1.5M5 11a7 7 0 0 0 11 5.7M12 18v3')
export const IconPhoneOff = L('M4 4l16 16M7 4H5a2 2 0 0 0-2 2 16 16 0 0 0 12 14 2 2 0 0 0 3-1.5V16l-4-1-1.5 1.5a11 11 0 0 1-3-3L10 11 9 7')
export const IconVolume   = L('M4 9v6h4l5 4V5L8 9H4zM17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11')
export const IconTerminal = L('M4 5h16v14H4zM7.5 10l3 2.5-3 2.5M13 15h4')
export const IconToggleOn = L('M8 6h8a6 6 0 0 1 0 12H8A6 6 0 0 1 8 6zM16 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z')
export const IconToggleOff= L('M8 6h8a6 6 0 0 1 0 12H8A6 6 0 0 1 8 6zM8 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z')
export const IconLoader   = (p: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8"
       strokeLinecap="round" className={`animate-spin ${p.className ?? ''}`} {...{ ...p, className: undefined }}>
    <path d="M12 3a9 9 0 1 0 9 9" />
  </svg>
)

// ── extra mappings ──
const _Activity = A('activity')
const _ArrowLeft = L('M19 12H5M11 6l-6 6 6 6')
const _ArrowRight = L('M5 12h14M13 6l6 6-6 6')
const _BarChart3 = A('bar-chart')
const _BookOpen = A('document')
const _Bot = A('activity')
const _Braces = A('contract')
const _CalendarDays = A('calendar')
const _CheckCircle = A('check-circle')
const _CheckCircle2 = A('check-circle')
const _ChevronLeft = L('M15 6l-6 6 6 6')
const _ChevronRight = L('M9 6l6 6-6 6')
const _Clock = A('clock')
const _Cloud = A('cloud')
const _Cpu = A('gauge')
const _Database = A('archive')
const _DollarSign = A('coins')
const _Download = A('download')
const _Eye = L('M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z')
const _EyeOff = L('M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6.5 0 10 6 10 6a17 17 0 0 1-3.2 3.9M6.6 7.6A17 17 0 0 0 2 12s3.5 6 10 6a9.8 9.8 0 0 0 4-.9')
const _FileCode = A('document')
const _FileText = A('document')
const _FlaskConical = A('report')
const _Globe = A('globe')
const _Home = A('home')
const _Key = A('key')
const _ListVideo = A('table')
const _Lock = A('lock')
const _Maximize2 = L('M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5')
const _Minimize2 = L('M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5')
const _MessageCircle = A('chat')
const _MessageSquare = A('chat')
const _Mic2 = L('M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3')
const _Music = A('activity')
const _Network = A('link')
const _PhoneIncoming = A('phone')
const _PhoneOutgoing = A('phone')
const _Play = L('M7 4.5v15l12-7.5-12-7.5z')
const _Plus = L('M12 5v14M5 12h14')
const _Server = A('warehouse')
const _Settings = A('settings')
const _SlidersHorizontal = A('sliders')
const _Sparkles = A('diamond')
const _Star = A('star')
const _Stethoscope = A('activity')
const _TrendingUp = A('trend-up')
const _Upload = A('upload')
const _User = A('user')
const _UserCheck = A('user-check')
const _Users = A('users')
const _Variable = A('table')
const _Voicemail = A('mail')
const _VolumeX = L('M4 9v6h4l5 4V5L8 9H4zM17 9l5 6M22 9l-5 6')
const _Webhook = A('plug')
const _Wrench = A('settings')
const _Zap = A('forecast')
export { _Activity as Activity, _ArrowLeft as ArrowLeft, _ArrowRight as ArrowRight, _BarChart3 as BarChart3, _BookOpen as BookOpen, _Bot as Bot, _Braces as Braces, _CalendarDays as CalendarDays, _CheckCircle as CheckCircle, _CheckCircle2 as CheckCircle2, _ChevronLeft as ChevronLeft, _ChevronRight as ChevronRight, _Clock as Clock, _Cloud as Cloud, _Cpu as Cpu, _Database as Database, _DollarSign as DollarSign, _Download as Download, _Eye as Eye, _EyeOff as EyeOff, _FileCode as FileCode, _FileText as FileText, _FlaskConical as FlaskConical, _Globe as Globe, _Home as Home, _Key as Key, _ListVideo as ListVideo, _Lock as Lock, _Maximize2 as Maximize2, _Minimize2 as Minimize2, _MessageCircle as MessageCircle, _MessageSquare as MessageSquare, _Mic2 as Mic2, _Music as Music, _Network as Network, _PhoneIncoming as PhoneIncoming, _PhoneOutgoing as PhoneOutgoing, _Play as Play, _Plus as Plus, _Server as Server, _Settings as Settings, _SlidersHorizontal as SlidersHorizontal, _Sparkles as Sparkles, _Star as Star, _Stethoscope as Stethoscope, _TrendingUp as TrendingUp, _Upload as Upload, _User as User, _UserCheck as UserCheck, _Users as Users, _Variable as Variable, _Voicemail as Voicemail, _VolumeX as VolumeX, _Webhook as Webhook, _Wrench as Wrench, _Zap as Zap }
