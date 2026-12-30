interface PlayStoreQrProps {
  label?: string;
  size?: number;
}

export const PlayStoreQr = ({
  label = "Scan with your Android phone to install Hush from Google Play",
  size = 104,
}: PlayStoreQrProps) => (
  <div className="hidden md:flex items-center gap-3 rounded-2xl border border-foreground/10 bg-white p-3 shadow-sm text-left max-w-xs">
    {/* biome-ignore lint/performance/noImgElement: static export, next/image optimisation unavailable */}
    <img
      src="/hush-play-qr.svg"
      alt="QR code to download Hush on Google Play"
      width={size}
      height={size}
      className="shrink-0 rounded-lg"
    />
    <div className="flex flex-col gap-1">
      <span className="text-xs font-semibold uppercase tracking-wide text-foreground">
        Get on your phone
      </span>
      <p className="text-xs leading-snug text-muted">{label}</p>
    </div>
  </div>
);
