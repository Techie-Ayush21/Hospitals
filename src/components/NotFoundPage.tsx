export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-6 text-center text-[#1E293B]">
      <div className="max-w-md">
        <p className="text-sm font-semibold tracking-widest text-[#0D7A7A] uppercase">
          Error 404
        </p>
        <h1 className="mt-3 font-['Plus_Jakarta_Sans',sans-serif] text-3xl font-bold tracking-tight text-[#0F2A44] sm:text-4xl">
          Hospital Preview Not Found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#475569]">
          This link is missing a valid hospital identifier or the preview has moved. Please check
          the URL shared with you and try again.
        </p>
        <div className="mt-8 rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-xs text-[#64748B]">
          Expected format: <code className="font-mono text-[#0F2A44]">/?h=hospital-id</code>
        </div>
      </div>
    </div>
  );
}
