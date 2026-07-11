import type { LucideIcon, LucideProps } from "lucide-react";
import {
  Anchor, Apple, ArrowUpCircle, Award, Banknote, BarChart3, BatteryCharging,
  BookOpen, BookOpenText, Bot, Brain, BrainCircuit, Briefcase, Building2,
  Calculator, CalendarCheck, CalendarClock, Car, ChefHat, CircleDot,
  ClipboardList, Clock, Code2, Compass, CreditCard, Cross, Crosshair, Crown,
  Cpu, DollarSign, Droplet, Dumbbell, Ear, Feather, FileText, Fingerprint,
  Flame, FolderKanban, FolderOpen, Footprints, Gem, GitBranch, GraduationCap,
  Hammer, Handshake, Heart, HeartHandshake, HeartPulse, Home, Hourglass,
  KeyRound, Layers, LayoutGrid, Leaf, LifeBuoy, Lightbulb, LineChart,
  ListOrdered, Lock, Mail, Map, Megaphone, MessageCircle, MessageSquareText,
  MessagesSquare, Mic, Milestone, Monitor, Moon, Move, Network, Palette,
  PartyPopper, PenLine, PenTool, PersonStanding, PiggyBank, Puzzle, Receipt,
  Repeat, Rocket, Scale, Search, Send, Share2, Shirt, ShieldAlert, ShieldCheck,
  ShoppingCart, Siren, Smile, Sparkles, SprayCan, Sprout, Star,
  StretchHorizontal, Target, TimerReset, TrendingUp, Trophy, Users, Users2,
  Video, Wallet, Waves, Wrench, Zap, CircleHelp,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Anchor, Apple, ArrowUpCircle, Award, Banknote, BarChart3, BatteryCharging,
  BookOpen, BookOpenText, Bot, Brain, BrainCircuit, Briefcase, Building2,
  Calculator, CalendarCheck, CalendarClock, Car, ChefHat, CircleDot,
  ClipboardList, Clock, Code2, Compass, CreditCard, Cross, Crosshair, Crown,
  Cpu, DollarSign, Droplet, Dumbbell, Ear, Feather, FileText, Fingerprint,
  Flame, FolderKanban, FolderOpen, Footprints, Gem, GitBranch, GraduationCap,
  Hammer, Handshake, Heart, HeartHandshake, HeartPulse, Home, Hourglass,
  KeyRound, Layers, LayoutGrid, Leaf, LifeBuoy, Lightbulb, LineChart,
  ListOrdered, Lock, Mail, Map, Megaphone, MessageCircle, MessageSquareText,
  MessagesSquare, Mic, Milestone, Monitor, Moon, Move, Network, Palette,
  PartyPopper, PenLine, PenTool, PersonStanding, PiggyBank, Puzzle, Receipt,
  Repeat, Rocket, Scale, Search, Send, Share2, Shirt, ShieldAlert, ShieldCheck,
  ShoppingCart, Siren, Smile, Sparkles, SprayCan, Sprout, Star,
  StretchHorizontal, Target, TimerReset, TrendingUp, Trophy, Users, Users2,
  Video, Wallet, Waves, Wrench, Zap,
};

/** Renders a lucide icon referenced by name from the data layer. */
export function SkillIcon({
  name,
  ...props
}: { name: string } & LucideProps) {
  const Icon = ICON_MAP[name] ?? CircleHelp;
  return <Icon {...props} />;
}
