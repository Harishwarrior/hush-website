export const Background = () => (
  <div
    aria-hidden="true"
    className="absolute inset-0 -z-20"
    style={{
      background:
        "linear-gradient(to bottom, var(--background) 0%, var(--surface) 100%)",
    }}
  />
);
