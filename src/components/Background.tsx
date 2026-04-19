export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-mesh opacity-20" />
      <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute top-[22%] right-[-14%] h-[360px] w-[360px] rounded-full bg-accent2/10 blur-3xl" />
    </div>
  );
}
