import { PlayStoreLink } from "@/components/play-store-link";
import { PlayStoreQr } from "@/components/play-store-qr";
import { features } from "@/constants/features";

export const Hero = () => (
  <section
    id="features"
    className="flex flex-col items-center text-center gap-8"
  >
    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight max-w-4xl leading-tight">
      Silence the Noise,
      <br />
      Keep What Matters <span aria-hidden="true">🔔</span>
    </h1>

    <p className="text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
      <strong>Hush — Clean up notifications</strong> helps you mute promotional
      alerts and spammy Android notification channels without blocking OTPs,
      direct messages, or delivery updates.
    </p>

    <div className="flex flex-col gap-4">
      {features.map((feature) => (
        <div
          key={feature.title}
          className="flex items-start gap-3 text-left max-w-lg"
        >
          <span className="text-2xl leading-none mt-0.5" aria-hidden="true">
            {feature.icon}
          </span>
          <div>
            <h2 className="font-semibold text-foreground">{feature.title}</h2>
            <p className="text-sm text-muted leading-relaxed">
              {feature.description}
            </p>
          </div>
        </div>
      ))}
    </div>

    <div className="flex flex-col items-center gap-4" id="download">
      <div className="flex flex-col md:flex-row items-center justify-center gap-5">
        <PlayStoreLink
          campaign="hero_cta"
          className="hover:opacity-85 transition-opacity duration-200"
          ariaLabel="Download Hush - Clean up notifications on Google Play"
        >
          {/* biome-ignore lint/performance/noImgElement: static export, next/image optimisation unavailable */}
          <img
            src="/google-play-badge.svg"
            alt="Get it on Google Play"
            width={200}
            height={60}
          />
        </PlayStoreLink>
        <PlayStoreQr />
      </div>
      <p className="text-sm text-muted">
        Free on Android. No account required. No ads. 100% on-device.
      </p>
    </div>
  </section>
);
