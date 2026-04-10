import { motion } from "motion/react";

export const DenseLeavesBackground = () => (
  <div className="absolute inset-0 z-0 overflow-hidden opacity-30 pointer-events-none mix-blend-overlay">
    <motion.div
      animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
      transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -top-[30%] -left-[20%] w-[140%] h-[140%] bg-gradient-to-br from-emerald-deep via-teal-rich to-sapphire blur-[100px] opacity-60"
    />
    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
      <motion.path
        d="M-100,100 C200,-50 500,200 300,500 C100,800 -200,400 -100,100 Z"
        fill="#0A2A1A"
        animate={{ d: [
          "M-100,100 C200,-50 500,200 300,500 C100,800 -200,400 -100,100 Z",
          "M-80,120 C220,-30 480,220 320,480 C120,780 -180,420 -80,120 Z",
          "M-100,100 C200,-50 500,200 300,500 C100,800 -200,400 -100,100 Z"
        ]}}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        opacity="0.8"
      />
      <motion.path
        d="M800,600 C500,800 200,500 400,200 C600,-100 1000,300 800,600 Z"
        fill="#1A4A3A"
        animate={{ d: [
          "M800,600 C500,800 200,500 400,200 C600,-100 1000,300 800,600 Z",
          "M780,580 C520,780 220,520 380,220 C580,-80 980,320 780,580 Z",
          "M800,600 C500,800 200,500 400,200 C600,-100 1000,300 800,600 Z"
        ]}}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        opacity="0.6"
      />
    </svg>
  </div>
);

const SkeletonLeaf = ({ className, delay = 0 }: { className?: string, delay?: number }) => (
  <motion.svg
    viewBox="0 0 200 400"
    className={`absolute ${className}`}
    animate={{ y: [0, -15, 0], rotate: [-2, 2, -2] }}
    transition={{ duration: 12, delay, repeat: Infinity, ease: "easeInOut" }}
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M100,380 C100,280 120,150 100,20" />
    <path d="M102,330 C130,300 160,260 180,230" />
    <path d="M98,310 C70,280 40,240 20,210" />
    <path d="M105,260 C140,230 170,190 190,150" />
    <path d="M95,240 C60,210 30,170 10,130" />
    <path d="M108,190 C140,160 160,120 170,80" />
    <path d="M92,170 C60,140 40,100 30,60" />
    <path d="M110,120 C130,90 140,60 140,30" />
    <path d="M90,100 C70,70 60,40 60,10" />
    <path d="M100,380 C150,360 200,230 100,20 C0,230 50,360 100,380 Z" strokeDasharray="4 6" opacity="0.4" />
  </motion.svg>
);

export const SkeletonLeavesBackground = ({ color = "text-gold-antique", opacity = "opacity-10" }: { color?: string, opacity?: string }) => (
  <div className={`absolute inset-0 z-0 overflow-hidden pointer-events-none ${opacity} ${color}`}>
    <SkeletonLeaf className="w-96 h-auto -top-20 -left-20 opacity-60 rotate-45" delay={0} />
    <SkeletonLeaf className="w-[30rem] h-auto top-40 -right-40 opacity-40 -rotate-45" delay={2} />
    <SkeletonLeaf className="w-80 h-auto -bottom-20 left-1/3 opacity-50 rotate-12" delay={4} />
  </div>
);

const Molecule = ({ className, delay = 0 }: { className?: string, delay?: number }) => (
  <motion.svg
    viewBox="0 0 200 200"
    className={`absolute ${className}`}
    animate={{ y: [-10, 10, -10], rotate: [-2, 2, -2] }}
    transition={{ duration: 15, delay, repeat: Infinity, ease: "easeInOut" }}
    stroke="currentColor"
    strokeWidth="1.5"
    fill="none"
  >
    <polygon points="50,50 80,35 110,50 110,80 80,95 50,80" />
    <polygon points="110,80 140,65 170,80 170,110 140,125 110,110" />
    <line x1="80" y1="95" x2="80" y2="125" />
    <line x1="110" y1="50" x2="140" y2="35" />
    <line x1="50" y1="50" x2="20" y2="35" />
    <line x1="55" y1="55" x2="75" y2="43" />
    <line x1="115" y1="85" x2="135" y2="73" />
    <text x="5" y="30" fontSize="10" fill="currentColor" stroke="none">HO</text>
    <text x="145" y="30" fontSize="10" fill="currentColor" stroke="none">OH</text>
    <text x="65" y="140" fontSize="10" fill="currentColor" stroke="none">COOH</text>
  </motion.svg>
);

export const MoleculesBackground = () => (
  <div className="absolute top-0 right-0 w-full md:w-1/2 h-full z-0 overflow-hidden pointer-events-none opacity-20 text-white mix-blend-overlay">
    <Molecule className="w-64 h-64 top-10 right-10 rotate-12" delay={0} />
    <Molecule className="w-48 h-48 bottom-10 right-1/4 -rotate-12" delay={3} />
    <Molecule className="w-72 h-72 top-1/3 -right-10 rotate-45 opacity-50" delay={1} />
  </div>
);

export const MineralDustBackground = () => {
  const crystalPaths = [
    // Organic Shard 1 - Softer edges
    <g key="c1">
      <path d="M45,10 Q65,20 55,85 Q35,90 25,60 Q20,30 45,10 Z" fill="currentColor" opacity="0.08"/>
      <path d="M45,10 Q65,20 55,85 Q45,50 45,10 Z" fill="currentColor" opacity="0.05"/>
      <path d="M45,10 Q25,60 45,50 Z" fill="currentColor" opacity="0.03"/>
    </g>,
    // Organic Shard 2 - Softer edges
    <g key="c2">
      <path d="M50,15 Q80,35 60,80 Q30,75 20,45 Q30,20 50,15 Z" fill="currentColor" opacity="0.06"/>
      <path d="M50,15 Q80,35 55,55 Z" fill="currentColor" opacity="0.03"/>
      <path d="M50,15 Q20,45 55,55 Z" fill="currentColor" opacity="0.08"/>
      <path d="M55,55 Q80,35 60,80 Z" fill="currentColor" opacity="0.03"/>
    </g>,
    // Organic Shard 3 - Softer edges
    <g key="c3">
      <path d="M40,20 Q70,25 80,60 Q50,85 25,65 Q20,40 40,20 Z" fill="currentColor" opacity="0.04"/>
      <path d="M40,20 Q70,25 55,50 Z" fill="currentColor" opacity="0.06"/>
      <path d="M55,50 Q70,25 80,60 Z" fill="currentColor" opacity="0.08"/>
      <path d="M25,65 Q55,50 50,85 Z" fill="currentColor" opacity="0.03"/>
    </g>
  ];

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-[#FCFAF5]">
      {/* Subtle earthy radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(247,244,238,0.8)_0%,rgba(252,250,245,0)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-br from-gold-antique/5 via-transparent to-emerald-deep/5" />
      
      {/* Mineral dust & mica flakes */}
      {Array.from({ length: 50 }).map((_, i) => {
        const isFlake = i % 4 === 0;
        const size = Math.random() * 4 + 1;
        return (
          <motion.div
            key={`dust-${i}`}
            className={`absolute ${isFlake ? 'rotate-45 rounded-sm' : 'rounded-full'} ${i % 3 === 0 ? 'bg-gold-antique' : 'bg-[#8A9A86]'}`}
            style={{
              width: size + 'px',
              height: size + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              opacity: Math.random() * 0.05 + 0.01,
            }}
            animate={{
              y: [0, -Math.random() * 100 - 30, 0],
              x: [0, Math.random() * 50 - 25, 0],
              rotate: isFlake ? [45, 270, 45] : 0,
              opacity: [0.01, Math.random() * 0.08 + 0.02, 0.01],
            }}
            transition={{
              duration: Math.random() * 30 + 30,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 15,
            }}
          />
        );
      })}

      {/* Large, faint crystalline formations */}
      {Array.from({ length: 6 }).map((_, i) => {
        const pathIndex = i % 3;
        const isEmerald = i % 2 === 0;
        return (
          <motion.svg
            key={`crystal-${i}`}
            viewBox="0 0 100 100"
            className={`absolute ${isEmerald ? 'text-[#8A9A86]' : 'text-gold-antique'}`}
            style={{
              width: Math.random() * 300 + 150 + 'px',
              height: Math.random() * 300 + 150 + 'px',
              left: (Math.random() * 120 - 10) + '%',
              top: (Math.random() * 120 - 10) + '%',
              transform: `rotate(${Math.random() * 360}deg)`,
            }}
            animate={{
              y: [0, -80, 0],
              x: [0, Math.random() * 60 - 30, 0],
              rotate: [0, Math.random() * 30 - 15, 0],
            }}
            transition={{
              duration: Math.random() * 40 + 60,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 20,
            }}
          >
            {crystalPaths[pathIndex]}
          </motion.svg>
        );
      })}
      
      {/* Earthy stone/paper texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
};
