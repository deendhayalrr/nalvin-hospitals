export default function PublicRouteLoading() {
  return (
    <div className="bg-white min-h-[60vh]">
      <div className="border-b border-[#E5E7EB]">
        <div className="container-editorial py-12 lg:py-16 space-y-5 animate-pulse">
          <div className="h-3 w-32 rounded bg-[#F1F5F9]" />
          <div className="h-10 w-72 max-w-full rounded-lg bg-[#EFF8F8]" />
          <div className="h-4 w-96 max-w-full rounded bg-[#F1F5F9]" />
          <div className="flex gap-3 pt-2">
            <div className="h-11 w-40 rounded-lg bg-[#EFF8F8]" />
            <div className="h-11 w-36 rounded-lg bg-[#F1F5F9]" />
          </div>
        </div>
      </div>
      <div className="container-editorial py-12 grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
        <div className="h-48 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC]" />
        <div className="h-48 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC]" />
        <div className="h-48 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC]" />
      </div>
    </div>
  );
}
