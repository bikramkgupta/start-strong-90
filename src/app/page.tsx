import Link from "next/link";
import {
  Target,
  Users,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Handshake,
  Zap,
  BarChart3,
  StickyNote,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const phases = [
  {
    title: "Days 1–30",
    subtitle: "Learn & Orient",
    description:
      "Understand the landscape, build relationships, and secure early credibility wins.",
    icon: BookOpen,
    color: "from-blue-500/10 to-blue-600/5",
    border: "border-blue-200",
    iconColor: "text-blue-600",
  },
  {
    title: "Days 31–60",
    subtitle: "Contribute & Align",
    description:
      "Turn insights into action. Deliver meaningful work and strengthen alignment.",
    icon: Handshake,
    color: "from-violet-500/10 to-violet-600/5",
    border: "border-violet-200",
    iconColor: "text-violet-600",
  },
  {
    title: "Days 61–90",
    subtitle: "Own & Deliver",
    description:
      "Demonstrate ownership, review impact, and build your plan for the next quarter.",
    icon: TrendingUp,
    color: "from-emerald-500/10 to-emerald-600/5",
    border: "border-emerald-200",
    iconColor: "text-emerald-600",
  },
];

const features = [
  {
    icon: Target,
    title: "18 Structured Milestones",
    description: "A research-backed framework covering every aspect of onboarding.",
  },
  {
    icon: CheckCircle2,
    title: "Task Tracking",
    description: "Check off subtasks and watch your progress build day by day.",
  },
  {
    icon: StickyNote,
    title: "Integrated Notes",
    description: "Capture observations, questions, and reflections alongside each milestone.",
  },
  {
    icon: BarChart3,
    title: "Progress Dashboard",
    description: "Visual progress tracking with phase breakdowns and completion rings.",
  },
  {
    icon: Users,
    title: "Relationship Mapping",
    description: "Structured prompts to build your network intentionally.",
  },
  {
    icon: Shield,
    title: "Private & Secure",
    description: "Your data stays yours. No tracking, no sharing, just your onboarding journey.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="mx-auto max-w-6xl flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Zap className="h-6 w-6 text-primary" />
            <span className="text-lg font-semibold tracking-tight">
              Start Strong 90
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 text-center">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-medium text-muted-foreground tracking-wide uppercase mb-4">
            Your First 90 Days, Intentionally
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
            Build confidence,
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              not just context.
            </span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            A practical onboarding system for learning fast, building trust, and
            delivering early wins. Register in seconds and start your structured
            90-day journey.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link href="/register">
              <Button size="lg" className="gap-2">
                Start Your Journey <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Phases */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Three phases. 90 days. One clear path.
          </h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
            Move from learning to contributing to owning with a proven structure.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {phases.map((phase) => (
            <div
              key={phase.title}
              className={`rounded-2xl border ${phase.border} bg-gradient-to-br ${phase.color} p-6 transition-shadow hover:shadow-md`}
            >
              <phase.icon className={`h-8 w-8 ${phase.iconColor} mb-4`} />
              <h3 className="font-semibold text-lg">{phase.title}</h3>
              <p className="text-sm font-medium text-muted-foreground mb-2">
                {phase.subtitle}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {phase.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Everything you need to ramp up fast
          </h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
            Small wins create momentum. Track every one of them.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border bg-card p-6 transition-shadow hover:shadow-sm"
            >
              <feature.icon className="h-6 w-6 text-primary mb-3" />
              <h3 className="font-semibold mb-1">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-2xl bg-gradient-to-r from-gray-900 to-gray-800 text-white p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Use your first 90 days intentionally.
          </h2>
          <p className="text-gray-300 mb-8 max-w-md mx-auto">
            Clarity first. Impact next. Register in under a minute.
          </p>
          <Link href="/register">
            <Button
              size="lg"
              variant="secondary"
              className="gap-2"
            >
              Create Your Plan <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8">
        <div className="mx-auto max-w-6xl px-6 flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            <span>Start Strong 90</span>
          </div>
          <p>A practical onboarding framework for your first 90 days.</p>
        </div>
      </footer>
    </div>
  );
}
