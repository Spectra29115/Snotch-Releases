import { useEffect, useState } from "react";
import {
  Activity,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clipboard,
  CloudSun,
  Command,
  Cpu,
  Fingerprint,
  Gamepad2,
  Github,
  KeyRound,
  ListTodo,
  LockKeyhole,
  Menu,
  Mic,
  Monitor,
  Moon,
  Music,
  PanelTop,
  ShieldCheck,
  Sparkles,
  Sun,
  Timer,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import mixerAsset from "@/assets/snotch-volume-mixer.webp.asset.json";
import overviewAsset from "@/assets/snotch-overview.webp.asset.json";
import nowPlayingAsset from "@/assets/snotch-now-playing.webp.asset.json";
import settingsDisplayAsset from "@/assets/snotch-settings-display.webp.asset.json";
import settingsToolsAsset from "@/assets/snotch-settings-tools.webp.asset.json";
import { siteConfig } from "@/config/site";

const navigation = [
  { label: "Features", id: "features" },
  { label: "Experience", id: "experience" },
  { label: "Privacy", id: "privacy" },
  { label: "About", id: "about" },
] as const;

const valueProps = [
  {
    icon: PanelTop,
    title: "Always within reach",
    text: "Open the compact interface by hovering, clicking, or using the global shortcut.",
  },
  {
    icon: Command,
    title: "Made for everyday flow",
    text: "Handle common controls and quick tasks without leaving the work in front of you.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy with useful controls",
    text: "Keep sensitive tools close, with capture settings and a locally encrypted vault.",
  },
];

const quickTools = [
  {
    icon: Clipboard,
    title: "Clipboard history",
    text: "A temporary, in-memory history that skips password managers.",
  },
  {
    icon: PanelTop,
    title: "Shelf",
    text: "Park files in a drag-and-drop space and pick them up when you need them.",
  },
  {
    icon: ListTodo,
    title: "Todos and notes",
    text: "Keep lightweight tasks and scratch notes beside your current work.",
  },
  {
    icon: Timer,
    title: "Timers",
    text: "Set a timer or alarm without opening another app.",
  },
  {
    icon: ArrowLeftRight,
    title: "Converter",
    text: "Convert units and handle local file conversions in one place.",
  },
  {
    icon: CloudSun,
    title: "Weather",
    text: "See local conditions using Open-Meteo weather data.",
  },
  {
    icon: Mic,
    title: "Discord",
    text: "Check voice-channel activity and call status at a glance.",
  },
  {
    icon: Activity,
    title: "Portfolio",
    text: "View read-only Trading 212 account and position information when connected.",
  },
];

const aiProviders = ["Claude / Anthropic", "OpenAI", "OpenRouter", "Custom endpoints"];
const usageSources = ["Claude Code", "Claude Desktop", "ChatGPT / Codex", "Gemini", "Cursor"];

const hardwareItems = [
  { icon: Cpu, label: "Processor and memory", detail: "CPU and RAM activity" },
  { icon: Monitor, label: "Graphics", detail: "GPU and video memory details" },
  { icon: Activity, label: "Network", detail: "Ping information" },
  { icon: Gamepad2, label: "Gaming", detail: "FPS support for DirectX, OpenGL, and Vulkan" },
];

type Theme = "dark" | "light";

export function SnotchSite() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [paywallOpen, setPaywallOpen] = useState(false);
  const openPaywall = () => setPaywallOpen(true);

  useEffect(() => {
    let savedTheme: string | null = null;
    try {
      savedTheme = window.localStorage.getItem("snotch-site-theme");
    } catch {
      savedTheme = null;
    }

    const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    const nextTheme: Theme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : preferredTheme;
    document.documentElement.dataset["theme"] = nextTheme;
    setTheme(nextTheme);
  }, []);

  useEffect(() => {
    const targets = navigation
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);

    if (targets.length === 0 || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
          .at(0);
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-24% 0px -62% 0px" },
    );

    targets.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset["theme"] = nextTheme;
    setTheme(nextTheme);
    try {
      window.localStorage.setItem("snotch-site-theme", nextTheme);
    } catch {
      // The current selection still applies when storage is unavailable.
    }
  };

  return (
    <div id="top" className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <a
        href="#main"
        className="sr-only z-[60] rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader
        theme={theme}
        activeSection={activeSection}
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((open) => !open)}
        onMenuClose={() => setMenuOpen(false)}
        onThemeToggle={toggleTheme}
        onGetSnotch={openPaywall}
      />
      <main id="main">
        <Hero onGetSnotch={openPaywall} />
        <ValueProposition />
        <DesktopExperience />
        <Productivity />
        <PrivacySection />
        <AiSection />
        <HardwareSection />
        <ProductExperience />
        <FinalCallToAction onGetSnotch={openPaywall} />
      </main>
      <SiteFooter />
      <SkipContinue />
      <PaywallDialog open={paywallOpen} onOpenChange={setPaywallOpen} />
    </div>
  );
}

function SiteHeader({
  theme,
  activeSection,
  menuOpen,
  onMenuToggle,
  onMenuClose,
  onThemeToggle,
  onGetSnotch,
}: {
  theme: Theme;
  activeSection: string;
  menuOpen: boolean;
  onMenuToggle: () => void;
  onMenuClose: () => void;
  onThemeToggle: () => void;
  onGetSnotch: () => void;
}) {
  return (
    <header className="site-nav-surface sticky top-0 z-50">
      <div className="site-container flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label="Snotch home">
            <img src="/snotch-mark.svg" alt="" width={32} height={32} className="size-8 rounded-md" />
          <span className="text-base font-bold tracking-normal">Snotch</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? "location" : undefined}
              className={`text-sm transition-colors hover:text-foreground ${
                activeSection === item.id ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            onClick={onThemeToggle}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            aria-pressed={theme === "light"}
            title={theme === "dark" ? "Light theme" : "Dark theme"}
          >
            {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
          </Button>
          <RepositoryIconButton />
          <GetSnotchButton onClick={onGetSnotch} className="hidden h-9 rounded-full px-4 sm:inline-flex" />
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={onMenuToggle}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="site-container flex flex-col gap-1 border-t border-border py-3 md:hidden"
        >
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={onMenuClose}
              aria-current={activeSection === item.id ? "location" : undefined}
              className="rounded-md px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              {item.label}
            </a>
          ))}
          <div className="px-3 pt-2 sm:hidden">
            <GetSnotchButton onClick={onGetSnotch} className="w-full rounded-full" />
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero({ onGetSnotch }: { onGetSnotch: () => void }) {
  return (
    <section className="overflow-hidden border-b border-border">
      <div className="site-container flex flex-col items-center pb-8 pt-8 text-center md:pb-6 md:pt-7">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-soft px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          BUILT FOR WINDOWS 11
        </span>
        <h1 className="mt-5 max-w-4xl text-balance text-4xl leading-[1.04] font-extrabold tracking-normal sm:text-5xl">
          Your desktop.
          <br />
          A little more powerful.
        </h1>
        <p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
          Snotch brings everyday controls, productivity tools, system insights, and privacy features together in one compact desktop experience.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" className="h-11 rounded-full px-6">
            <a href="#features">
              Explore Features <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <GetSnotchButton onClick={onGetSnotch} className="h-11 rounded-full px-6" />
        </div>
        {!siteConfig.releasesUrl && (
          <p className="mt-2 text-xs text-muted-foreground">The release link will be added when the official URL is supplied.</p>
        )}
        <p className="mt-4 text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">EXCLUSIVELY FOR WINDOWS 11</p>

        <figure className="mt-4 w-full max-w-[650px]">
          <div className="overflow-hidden rounded-lg border border-border bg-card product-shadow">
            <img
              src={overviewAsset.url}
              alt="Snotch overview interface with clock, weather, media, focus control, and volume slider"
              width={1040}
              height={504}
              fetchPriority="high"
              decoding="async"
              className="block h-auto w-full"
            />
          </div>
          <figcaption className="mt-2 text-left text-[11px] leading-5 text-muted-foreground">
            Built-in browser showcase capture · example content · Windows controls are not active in this website preview.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function ValueProposition() {
  return (
    <section id="features" className="scroll-mt-24 pb-16 pt-6 md:pb-20 md:pt-6">
      <div className="site-container">
        <SectionHeading
          eyebrow="WHY SNOTCH"
          title="Less switching. More doing."
          description="Your desktop is where everything happens. Snotch makes the things you use most easier to reach, without pulling you away from your work."
        />
        <div className="mt-10 grid border-t border-border md:grid-cols-3">
          {valueProps.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className={`border-b border-border py-6 md:border-b-0 md:py-7 ${index < valueProps.length - 1 ? "md:border-r md:pr-7" : ""} ${index > 0 ? "md:pl-7" : ""}`}
              >
                <Icon className="size-5 text-primary" aria-hidden="true" />
                <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function DesktopExperience() {
  return (
    <section className="border-y border-border bg-surface-soft py-16 md:py-20">
      <div className="site-container">
        <SectionHeading
          eyebrow="DESKTOP EXPERIENCE"
          title="Your desktop, under control."
          description="A focused overview, then the control you need—right at the top edge of your Windows desktop."
        />

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[0.84fr_1.16fr] lg:gap-14">
          <div>
            <FeatureLabel icon={<Monitor aria-hidden="true" />} text="Overview" />
            <h3 className="mt-4 max-w-xl text-2xl leading-tight font-bold sm:text-3xl">The essentials, close at hand.</h3>
            <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground">
              Check the clock and weather, adjust volume, see what is playing, and reach Windows focus, presentation mode, or Insight controls.
            </p>
            <ul className="mt-6 grid gap-3 text-sm text-muted-foreground">
              <Bullet>Hover, click, or use Ctrl + Alt + Space to open</Bullet>
              <Bullet>Move the notch by dragging it into position</Bullet>
              <Bullet>Open from the system tray and keep useful tools nearby</Bullet>
            </ul>
          </div>
          <Screenshot
            asset={nowPlayingAsset.url}
            alt="Snotch Now Playing view showing album art, playback progress, transport controls, and the tool dock"
            width={1040}
            height={504}
            caption="Now Playing · captured from Snotch’s browser showcase"
          />
        </div>

        <div className="mt-14 grid items-center gap-8 border-t border-border pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Screenshot
            asset={mixerAsset.url}
            alt="Snotch Now Playing screen expanded to show per-application audio volume controls"
            width={780}
            height={625}
            caption="Per-app volume mixer · source project screenshot with example playback"
          />
          <div>
            <FeatureLabel icon={<Music aria-hidden="true" />} text="Now Playing" />
            <h3 className="mt-4 max-w-xl text-2xl leading-tight font-bold sm:text-3xl">Control audio without losing your place.</h3>
            <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground">
              Control Windows media sessions with album art, playback progress, and a live equalizer. Expand the mixer for per-app volume controls.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Tag>Media sessions</Tag>
              <Tag>Playback controls</Tag>
              <Tag>Per-app mixer</Tag>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Productivity() {
  return (
    <section className="py-16 md:py-20">
      <div className="site-container">
        <SectionHeading
          eyebrow="PRODUCTIVITY"
          title="Small utilities. Big difference."
          description="Everyday tools that keep small tasks from turning into another app switch."
        />
        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickTools.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-lg border border-border bg-card p-5 transition-colors hover:bg-accent">
                <span className="flex size-9 items-center justify-center rounded-md bg-secondary text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-sm font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PrivacySection() {
  return (
    <section id="privacy" className="scroll-mt-24 border-y border-border bg-surface-soft py-16 md:py-20">
      <div className="site-container">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="PRIVACY & SECURITY"
              title="Useful features. Thoughtful privacy."
              description="Controls for screen sharing, secure storage, and activity indicators—built around Windows and local use."
            />
            <div className="mt-8 grid gap-5">
              <PrivacyPoint
                icon={<ShieldCheck aria-hidden="true" />}
                title="Insight capture exclusion"
                text="Requests Windows Display Affinity capture exclusion while Snotch remains visible on your display. Supported capture methods vary; this is not a universal recording guarantee."
              />
              <PrivacyPoint
                icon={<LockKeyhole aria-hidden="true" />}
                title="A vault kept on this PC"
                text="The Vault uses Windows DPAPI encryption, supports optional Windows Hello protection, and stores password and TOTP entries locally. Private clipboard copies clear after 30 seconds."
              />
              <PrivacyPoint
                icon={<Fingerprint aria-hidden="true" />}
                title="Privacy indicators"
                text="Small indicators show microphone, camera, and screen-capture activity when those signals are available to Windows."
              />
              <PrivacyPoint
                icon={<Clipboard aria-hidden="true" />}
                title="Temporary clipboard history"
                text="History stays in memory and skips password managers; it is not presented as a permanent archive."
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:pt-3">
            <Screenshot
              asset={settingsToolsAsset.url}
              alt="Snotch settings showing enabled tools and Windows Hello vault settings, without vault entries"
              width={1320}
              height={916}
              caption="Tools and Vault settings · no account entries shown"
            />
            <Screenshot
              asset={settingsDisplayAsset.url}
              alt="Snotch display settings showing visibility, focus, gaming, and recording indicator options"
              width={1320}
              height={916}
              caption="Display, focus, and recording indicators"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function AiSection() {
  return (
    <section className="py-16 md:py-20">
      <div className="site-container grid gap-10 lg:grid-cols-[0.84fr_1.16fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="AI INTEGRATION"
            title="Your AI ecosystem, in one place."
            description="Open a streaming AI chat or glance at supported usage sources without leaving the desktop overlay."
          />
          <p className="mt-5 max-w-lg text-sm leading-6 text-muted-foreground">
            Claude Desktop usage is read passively from its local quota cache. Snotch does not modify the Claude Desktop app.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2">
          <div className="border-t border-border pt-5">
            <span className="flex size-9 items-center justify-center rounded-md bg-secondary text-primary">
              <Sparkles className="size-4" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-base font-semibold">AI Chat</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Streaming conversations with supported providers or a custom endpoint.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {aiProviders.map((provider) => <Tag key={provider}>{provider}</Tag>)}
            </div>
          </div>
          <div className="border-t border-border pt-5">
            <span className="flex size-9 items-center justify-center rounded-md bg-secondary text-primary">
              <Activity className="size-4" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-base font-semibold">AI usage tracking</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Supported plan windows, read from each tool’s existing local sign-in or quota data.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {usageSources.map((provider) => <Tag key={provider}>{provider}</Tag>)}
            </div>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">Availability depends on the provider being installed and signed in. No usage values are shown in this website preview.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function HardwareSection() {
  return (
    <section className="border-y border-border bg-surface-soft py-16 md:py-20">
      <div className="site-container">
        <div className="grid gap-9 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="HARDWARE & GAMING"
              title="Know what your system is doing."
              description="Useful system signals without keeping a separate monitoring window open."
            />
            <p className="mt-5 max-w-lg text-sm leading-6 text-muted-foreground">
              Live values depend on Windows hardware and permissions. This website uses text instead of simulated metrics.
            </p>
          </div>
          <div className="grid gap-0 border-y border-border sm:grid-cols-2 sm:gap-x-8">
            {hardwareItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex gap-4 border-b border-border py-5 last:border-b-0 sm:even:border-b-0">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">{item.label}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductExperience() {
  const steps = [
    { number: "01", title: "Access", text: "Hover over the notch, click it, or press Ctrl + Alt + Space." },
    { number: "02", title: "Interact", text: "Choose a control or utility from the expanded interface." },
    { number: "03", title: "Get back to work", text: "Finish the quick task and return to what you were doing." },
  ];

  return (
    <section id="experience" className="scroll-mt-24 py-16 md:py-20">
      <div className="site-container">
        <SectionHeading
          eyebrow="A SIMPLE FLOW"
          title="A better way to interact with Windows."
          description="A small, direct path from what you need to the rest of your work."
        />
        <div className="mt-10 grid gap-0 border-y border-border md:grid-cols-3">
          {steps.map((step, index) => (
            <article
              key={step.number}
              className={`py-6 md:py-7 ${index < steps.length - 1 ? "border-b border-border md:border-b-0 md:border-r md:pr-8" : ""} ${index > 0 ? "md:pl-8" : ""}`}
            >
              <span className="font-mono text-xs font-semibold tracking-normal text-primary">{step.number}</span>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCallToAction({ onGetSnotch }: { onGetSnotch: () => void }) {
  return (
    <section id="about" className="scroll-mt-24 border-y border-border bg-surface-soft py-16 text-center md:py-20">
      <div className="site-container flex flex-col items-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground">
          <Monitor className="size-3.5 text-primary" aria-hidden="true" />
          WINDOWS 11 DESKTOP APP
        </span>
        <h2 className="mt-5 max-w-3xl text-balance text-3xl leading-tight font-bold sm:text-4xl">Make your Windows desktop work better.</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
          Bring everyday controls, productivity tools, and system insights together with Snotch.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <GetSnotchButton onClick={onGetSnotch} className="h-11 rounded-full px-6" />
          <RepositoryButton className="h-11 rounded-full px-6" />
        </div>
        {(!siteConfig.releasesUrl || !siteConfig.repositoryUrl) && (
          <p className="mt-3 max-w-lg text-xs leading-5 text-muted-foreground">
            The official GitHub release and repository destinations are waiting for their URLs.
          </p>
        )}
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border py-10 pb-24 md:pb-10">
      <div className="site-container grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
        <div className="max-w-xl">
          <a href="#top" className="inline-flex items-center gap-2.5" aria-label="Snotch home">
            <img src="/snotch-mark.svg" alt="" width={28} height={28} className="size-7 rounded-md" />
            <span className="font-bold">Snotch</span>
          </a>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">A privacy-first Dynamic Island-style desktop overlay for Windows 11.</p>
          <p className="mt-4 text-xs text-muted-foreground">
            Licensed under <a href={siteConfig.license.url} target="_blank" rel="noreferrer" className="text-foreground underline decoration-border underline-offset-4">{siteConfig.license.name}</a>.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
            {siteConfig.attribution.map((item) => (
              <a key={item.name} href={item.url} target="_blank" rel="noreferrer" title={item.note} className="underline decoration-border underline-offset-4 hover:text-foreground">
                {item.name}
              </a>
            ))}
          </div>
          <p className="mt-2 text-[11px] leading-5 text-muted-foreground">
            Snotch is based on L4-Windows-NotchBar (GPL-3.0); notch proportions were derived from NotchDrop (MIT).
          </p>
        </div>

        <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
          <a href="#features" className="text-muted-foreground hover:text-foreground">Features</a>
          <a href="#experience" className="text-muted-foreground hover:text-foreground">Experience</a>
          <a href="#privacy" className="text-muted-foreground hover:text-foreground">Privacy</a>
          {siteConfig.repositoryUrl ? (
            <a href={siteConfig.repositoryUrl} className="text-muted-foreground hover:text-foreground">Explore source</a>
          ) : (
            <span aria-disabled="true" title="Repository URL not supplied yet" className="text-muted-foreground">Source link pending</span>
          )}
          {siteConfig.releasesUrl ? (
            <a href={siteConfig.releasesUrl} className="text-muted-foreground hover:text-foreground">GitHub Releases</a>
          ) : (
            <span aria-disabled="true" title="Release URL not supplied yet" className="text-muted-foreground">Release link pending</span>
          )}
        </nav>
      </div>
      <div className="site-container mt-8 border-t border-border pt-5 text-[11px] text-muted-foreground">
        <span>© Snotch · {siteConfig.platform}</span>
      </div>
    </footer>
  );
}

function SkipContinue() {
  return (
    <div className="fixed bottom-4 right-4 z-40">
      <Button asChild variant="secondary" size="sm" className="rounded-full border border-border bg-inverse text-inverse-foreground shadow-md hover:bg-inverse/90">
        <a href={siteConfig.releasesUrl || siteConfig.repositoryUrl} aria-label="Skip and continue to Snotch GitHub releases">
          Skip &amp; Continue <ArrowUpRight aria-hidden="true" />
        </a>
      </Button>
    </div>
  );
}

function GetSnotchButton({ className = "", onClick }: { className?: string; onClick: () => void }) {
  const content = <>Get Snotch <ArrowUpRight aria-hidden="true" /></>;
  return (
    <Button type="button" className={className} onClick={onClick}>
      {content}
    </Button>
  );
}

function PaywallDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const price = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(siteConfig.paywall.priceUsd);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-3xl gap-0 overflow-hidden border-border bg-background p-0">
        <div className="grid md:grid-cols-[1.05fr_0.95fr]">
          <div className="border-b border-border bg-surface-soft p-5 md:border-b-0 md:border-r md:p-7">
            <div className="overflow-hidden rounded-md border border-border bg-card">
              <img
                src={overviewAsset.url}
                alt="Snotch desktop overlay showing its clock, weather, media, focus, and volume controls"
                width={1040}
                height={504}
                className="block h-auto w-full"
              />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Snotch for Windows 11</p>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <DialogHeader className="text-left">
              <p className="text-[11px] font-semibold tracking-[0.1em] text-primary">ONE-TIME PURCHASE</p>
              <DialogTitle className="text-3xl leading-tight">Get Snotch</DialogTitle>
              <DialogDescription className="leading-6">
                A compact desktop experience for everyday controls, productivity, and system insights.
              </DialogDescription>
            </DialogHeader>
            <div className="mt-6 flex items-end justify-between gap-4 border-y border-border py-5">
              <div>
                <p className="text-sm font-semibold">Pay once</p>
                <p className="mt-1 text-xs text-muted-foreground">No recurring charge</p>
              </div>
              <p className="text-4xl font-bold tabular-nums">{price}</p>
            </div>
            <Button className="mt-6 w-full" disabled>
              Continue to payment <ArrowRight aria-hidden="true" />
            </Button>
            <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">
              Checkout requires a paid workspace plan.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function RepositoryButton({ className = "" }: { className?: string }) {
  return siteConfig.repositoryUrl ? (
    <Button asChild variant="outline" className={className}>
      <a href={siteConfig.repositoryUrl}>Explore the Source <ArrowUpRight aria-hidden="true" /></a>
    </Button>
  ) : (
    <Button variant="outline" className={`disabled:opacity-75 ${className}`} disabled title="The official repository URL has not been supplied yet.">
      Explore the Source <ArrowUpRight aria-hidden="true" />
    </Button>
  );
}

function RepositoryIconButton() {
  return siteConfig.repositoryUrl ? (
    <Button asChild variant="ghost" size="icon" title="Open the Snotch repository">
      <a href={siteConfig.repositoryUrl} aria-label="Open the Snotch repository"><Github aria-hidden="true" /></a>
    </Button>
  ) : (
    <Button variant="ghost" size="icon" disabled title="Repository URL not supplied yet" aria-label="Snotch repository link not configured">
      <Github aria-hidden="true" />
    </Button>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-[11px] font-semibold tracking-[0.1em] text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-balance text-3xl leading-tight font-bold sm:text-4xl">{title}</h2>
      <p className="mt-3 max-w-2xl text-pretty text-sm leading-6 text-muted-foreground sm:text-base">{description}</p>
    </div>
  );
}

function FeatureLabel({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary">
      {icon}
      {text}
    </span>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">{children}</span>;
}

function PrivacyPoint({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex gap-3.5">
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">{icon}</span>
      <div>
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
      </div>
    </div>
  );
}

function Screenshot({
  asset,
  alt,
  width,
  height,
  caption,
}: {
  asset: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}) {
  return (
    <figure className="min-w-0">
      <div className="overflow-hidden rounded-lg border border-border bg-card product-shadow">
        <img
          src={asset}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </div>
      <figcaption className="mt-2 text-[11px] leading-5 text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}