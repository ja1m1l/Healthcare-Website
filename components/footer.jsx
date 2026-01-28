export default function Footer() {
  return (
    <footer className="w-full border-t-4 border-teal-400/50 bg-gradient-to-r from-slate-900 via-teal-900 to-slate-900 text-white h-14 smooth-colors shadow-2xl shadow-teal-600/30 mt-auto">
      <div className="container mx-auto h-full px-4">
        <div className="h-full flex items-center justify-between">
          <div className="text-sm text-cyan-200 font-semibold" aria-hidden="true">
            Health at Your Fingertips
          </div>
          <div className="text-sm font-bold bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-400 bg-clip-text text-transparent">
            Healthify
          </div>
          <div className="text-sm text-cyan-200 font-semibold" aria-hidden="true">
            Stay Healthy
          </div>
        </div>
      </div>
    </footer>
  )
}
