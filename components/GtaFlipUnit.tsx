'use client';

interface GtaFlipUnitProps {
  value: number;
  label: string;
  showColon?: boolean;
}

export default function GtaFlipUnit({ value, label, showColon = false }: GtaFlipUnitProps) {
  return (
    <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
      <div className="flex flex-col items-center">
        {/* Tall clock container with gradient border */}
        <div className="relative group">
          {/* Gradient border effect */}
          <div className="absolute -inset-0.5 bg-gradient-to-b from-purple-500/50 via-pink-500/50 to-indigo-500/50 rounded-2xl blur-sm group-hover:blur-md transition-all duration-300"></div>

          {/* Main number display */}
          <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white font-main rounded-2xl text-center shadow-2xl overflow-hidden
                        px-10 py-24 sm:px-12 sm:py-28 md:px-14 md:py-36 lg:px-16 lg:py-44
                        min-w-[140px] sm:min-w-[160px] md:min-w-[190px] lg:min-w-[220px]">
            {/* Subtle top highlight */}
            <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/5 to-transparent pointer-events-none"></div>

            {/* Number with responsive sizing */}
            <div className="relative text-[22vw] sm:text-[20vw] md:text-[19vw] lg:text-[18vw] xl:text-[17vw] leading-none tracking-tight">
              {String(value).padStart(2, '0')}
            </div>

            {/* Subtle bottom shadow */}
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>
          </div>
        </div>

        {/* Label directly below clock - larger and more visible */}
        <p className="mt-3 sm:mt-4 text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-white font-main tracking-[0.2em] opacity-95">
          {label}
        </p>
      </div>

      {/* Colon separator */}
      {showColon && (
        <span className="text-white font-main text-[14vw] sm:text-[12vw] md:text-[11vw] lg:text-[10vw] xl:text-[9vw] leading-none opacity-80 -mb-12 sm:-mb-16 md:-mb-20">:</span>
      )}
    </div>
  );
}
