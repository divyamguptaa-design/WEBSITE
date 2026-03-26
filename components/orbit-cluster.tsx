import Image from "next/image";
import { orbitAvatars, WHATSAPP_URL } from "@/lib/data";

type OrbitClusterProps = {
  size?: "lg" | "md";
  title: string;
  ctaLabel?: string;
};

const orbitSizes = {
  lg: { shell: "h-[420px] w-[420px] sm:h-[560px] sm:w-[560px]", rings: [180, 290, 390] },
  md: { shell: "h-[320px] w-[320px] sm:h-[430px] sm:w-[430px]", rings: [130, 215, 300] },
};

export function OrbitCluster({ size = "lg", title, ctaLabel = "Book a Strategy Call" }: OrbitClusterProps) {
  const config = orbitSizes[size];

  return (
    <div className={`relative mx-auto ${config.shell}`}>
      {config.rings.map((ring, index) => (
        <div
          key={ring}
          className="orbit-ring"
          style={{
            width: ring,
            height: ring,
            opacity: 0.95 - index * 0.16,
          }}
        />
      ))}

      {orbitAvatars.map((avatar) => {
        const radius = config.rings[Math.min(avatar.orbit - 1, config.rings.length - 1)] / 2;
        const angle = (avatar.angle * Math.PI) / 180;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        return (
          <div
            key={`${avatar.alt}-${avatar.angle}`}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}
          >
            <Image
              src={avatar.src}
              alt={avatar.alt}
              width={avatar.size}
              height={avatar.size}
              className="rounded-full border border-white/20 bg-[#110b42] shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
            />
          </div>
        );
      })}

      <div className="panel absolute left-1/2 top-1/2 z-20 flex w-[210px] -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-[28px] px-6 py-8 text-center sm:w-[250px]">
        <h3 className="font-display text-2xl font-semibold leading-tight text-white">{title}</h3>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="cta-button mt-5 px-5 py-2.5 text-xs sm:text-sm"
        >
          {ctaLabel}
        </a>
      </div>
    </div>
  );
}
