export default function Loading() {
  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col justify-between p-6 overflow-hidden">
      {/* Header Skeleton */}
      <div className="max-w-6xl mx-auto w-full flex justify-between items-center py-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-zinc-800 animate-pulse" />
          <div className="w-24 h-4 rounded bg-zinc-800 animate-pulse hidden sm:block" />
        </div>
        <div className="w-64 h-8 rounded-full bg-zinc-800/60 animate-pulse hidden md:block" />
        <div className="w-8 h-8 rounded-full bg-zinc-800 animate-pulse" />
      </div>

      {/* Hero Skeleton */}
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
        {/* Left Side */}
        <div className="lg:col-span-7 space-y-6">
          <div className="w-32 h-5 rounded-full bg-zinc-800 animate-pulse" />
          <div className="w-full sm:w-[400px] h-12 rounded-xl bg-zinc-800 animate-pulse" />
          <div className="w-64 h-6 rounded bg-zinc-800/80 animate-pulse" />
          <div className="space-y-2">
            <div className="w-full h-4 rounded bg-zinc-800/60 animate-pulse" />
            <div className="w-full h-4 rounded bg-zinc-800/60 animate-pulse" />
            <div className="w-2/3 h-4 rounded bg-zinc-800/60 animate-pulse" />
          </div>
          <div className="flex gap-4 pt-4">
            <div className="w-32 h-12 rounded-xl bg-zinc-800 animate-pulse" />
            <div className="w-36 h-12 rounded-xl bg-zinc-800/70 animate-pulse" />
          </div>
        </div>

        {/* Right Side */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-md h-64 rounded-2xl bg-zinc-900 border border-zinc-800/50 flex flex-col p-4 space-y-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-zinc-800" />
              <div className="w-3 h-3 rounded-full bg-zinc-800" />
              <div className="w-3 h-3 rounded-full bg-zinc-800" />
            </div>
            <div className="w-full h-full rounded bg-zinc-800/40 animate-pulse" />
          </div>
        </div>
      </div>

      <div className="w-full max-w-6xl mx-auto flex justify-between py-4 border-t border-zinc-900">
        <div className="w-36 h-3 bg-zinc-900 rounded" />
        <div className="w-24 h-3 bg-zinc-900 rounded" />
      </div>
    </div>
  );
}
