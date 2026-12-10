import {
  Brain,
  Code2,
  Cpu,
  Lightbulb,
  Monitor,
  Network,
  ShoppingBag,
  Sparkles,
  Wallet,
  Workflow,
} from "lucide-react";

interface CascadeNode {
  id: string;
  label: string;
  Icon: typeof Lightbulb;
  offsetClass: string;
  scaleClass: string;
  opacityClass: string;
  accent?: boolean;
}

const STREAM_NODES: CascadeNode[] = [
  {
    id: "idea",
    label: "Ideação",
    Icon: Lightbulb,
    offsetClass: "translate-x-4",
    scaleClass: "scale-100",
    opacityClass: "opacity-90",
    accent: true,
  },
  {
    id: "code",
    label: "Código",
    Icon: Code2,
    offsetClass: "-translate-x-10",
    scaleClass: "scale-95",
    opacityClass: "opacity-75",
  },
  {
    id: "workflow",
    label: "Automação",
    Icon: Workflow,
    offsetClass: "translate-x-12",
    scaleClass: "scale-105",
    opacityClass: "opacity-95",
    accent: true,
  },
  {
    id: "wallet",
    label: "Finanças",
    Icon: Wallet,
    offsetClass: "-translate-x-6",
    scaleClass: "scale-90",
    opacityClass: "opacity-65",
  },
  {
    id: "monitor",
    label: "Sistemas",
    Icon: Monitor,
    offsetClass: "translate-x-8",
    scaleClass: "scale-100",
    opacityClass: "opacity-85",
  },
  {
    id: "bag",
    label: "Comércio",
    Icon: ShoppingBag,
    offsetClass: "-translate-x-12",
    scaleClass: "scale-95",
    opacityClass: "opacity-75",
  },
  {
    id: "cpu",
    label: "Inteligência",
    Icon: Cpu,
    offsetClass: "translate-x-5",
    scaleClass: "scale-105",
    opacityClass: "opacity-90",
    accent: true,
  },
  {
    id: "brain",
    label: "Estratégia",
    Icon: Brain,
    offsetClass: "-translate-x-7",
    scaleClass: "scale-90",
    opacityClass: "opacity-70",
  },
  {
    id: "network",
    label: "Conexões",
    Icon: Network,
    offsetClass: "translate-x-11",
    scaleClass: "scale-95",
    opacityClass: "opacity-80",
  },
  {
    id: "sparkles",
    label: "Experiência",
    Icon: Sparkles,
    offsetClass: "-translate-x-4",
    scaleClass: "scale-100",
    opacityClass: "opacity-85",
    accent: true,
  },
];

function CascadeTrack({ suffix }: { suffix: string }) {
  return (
    <div className="flex flex-col items-center gap-7 py-3.5">
      {STREAM_NODES.map((node) => {
        const Icon = node.Icon;
        return (
          <div
            key={`${node.id}-${suffix}`}
            className={`relative flex items-center justify-center ${node.offsetClass} ${node.scaleClass} ${node.opacityClass}`}
          >
            {/* Subtle connecting dot */}
            <span
              className={`absolute -top-3.5 h-1 w-1 rounded-full ${
                node.accent ? "bg-[#A58D68]" : "bg-[#858580]/50"
              }`}
            />
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full border backdrop-blur-[2px] ${
                node.accent
                  ? "border-[#A58D68]/55 bg-[#FFFFFF]/85 text-[#A58D68] shadow-[0_6px_22px_rgba(165,141,104,0.12)]"
                  : "border-[#DDDAD1] bg-[#FFFFFF]/65 text-[#17191C]/75"
              }`}
            >
              <Icon className="h-[18px] w-[18px] stroke-[1.45]" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function HeroIconCascade() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full"
    >
      {/* Desktop Organic Vertical Waterfall */}
      <div className="hidden lg:block relative h-[430px] w-full overflow-hidden">
        {/* Fine architectural SVG connecting threads */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 360 430"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M180 0 C140 90, 230 160, 175 240 C130 310, 215 370, 180 430"
            stroke="#DDDAD1"
            strokeWidth="1"
          />
          <path
            d="M210 0 C250 110, 145 200, 200 310 C225 360, 170 400, 195 430"
            stroke="#A58D68"
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="3 6"
          />
          <line
            x1="120"
            y1="0"
            x2="120"
            y2="430"
            stroke="#DDDAD1"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
          <circle cx="120" cy="112" r="2" fill="#A58D68" fillOpacity="0.6" />
          <circle cx="242" cy="268" r="2" fill="#17191C" fillOpacity="0.3" />
          <circle cx="176" cy="340" r="2.5" fill="#FFFFFF" />
        </svg>

        {/* Continuous slow downward stream */}
        <div className="waterfall-stream flex flex-col items-center">
          <CascadeTrack suffix="a" />
          <CascadeTrack suffix="b" />
        </div>

        {/* Soft top & bottom fade masks into #F4F2ED canvas */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#F4F2ED] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F4F2ED] to-transparent" />
      </div>

      {/* Mobile Simplified Horizontal Ribbon (non-intrusive) */}
      <div className="lg:hidden flex items-center justify-between gap-2 pt-4 opacity-80">
        {[Lightbulb, Code2, Workflow, Wallet, ShoppingBag, Cpu].map(
          (Icon, idx) => (
            <div
              key={idx}
              className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                idx % 2 === 0
                  ? "border-[#A58D68]/50 bg-[#FFFFFF]/80 text-[#A58D68]"
                  : "border-[#DDDAD1] bg-[#FFFFFF]/60 text-[#17191C]/70"
              }`}
            >
              <Icon className="h-4 w-4 stroke-[1.45]" />
            </div>
          )
        )}
      </div>
    </div>
  );
}
