import {
  Activity, AlertTriangle, ArrowDownUp, ArrowRight, BadgeCheck, Banknote, Barcode, Bell, Boxes, Calculator, CalendarDays,
  Check, ChartNoAxesCombined, ChartPie, ChevronDown, ChevronLeft, ChevronRight, CircleDollarSign, ClipboardList, Clock,
  Coins, CreditCard, Download, Eye, FileDown, Filter, Home, Layers, LayoutDashboard, Link2, Lock, LogOut, Mail, MapPin,
  Menu, MessageCircle, Minus, Package, PackagePlus, Pencil, Phone, Plus, Printer, QrCode, ReceiptText, RefreshCw, Save,
  Search, Settings, ShieldCheck, ShoppingCart, Sparkles, Store, Tag, Trash2, TrendingUp, Truck, User, UserCog, Users,
  WifiOff, X, Wallet, History, Scale, Send, Shield, Star, Hash, IdCard, Building2, Percent, Info, CircleCheck, CircleX, ArrowUp, Copy, Headphones, CircleHelp, Cookie, FileText,
} from 'lucide-react';

const MAPA = {
  Activity, AlertTriangle, ArrowDownUp, ArrowRight, BadgeCheck, Banknote, Barcode, Bell, Boxes, Calculator, CalendarDays,
  Check, ChartNoAxesCombined, ChartPie, ChevronDown, ChevronLeft, ChevronRight, CircleDollarSign, ClipboardList, Clock,
  Coins, CreditCard, Download, Eye, FileDown, Filter, Home, Layers, LayoutDashboard, Link2, Lock, LogOut, Mail, MapPin,
  Menu, MessageCircle, Minus, Package, PackagePlus, Pencil, Phone, Plus, Printer, QrCode, ReceiptText, RefreshCw, Save,
  Search, Settings, ShieldCheck, ShoppingCart, Sparkles, Store, Tag, Trash2, TrendingUp, Truck, User, UserCog, Users,
  WifiOff, X, Wallet, History, Scale, Send, Shield, Star, Hash, IdCard, Building2, Percent, Info, CircleCheck, CircleX, ArrowUp, Copy, Headphones, CircleHelp, Cookie, FileText,
};

/** Icono vectorial por nombre (lucide). Nunca emojis. */
export default function Icono({ nombre, className = 'size-5', ...resto }) {
  const Componente = MAPA[nombre] || Info;
  return <Componente className={className} aria-hidden="true" {...resto} />;
}
