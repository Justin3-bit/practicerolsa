import Link from 'next/link'

export default function HomePage() {
  return (
    <div>

      {/* Hero Section */}
      <div className="text-center py-20">
        <h1 className="text-5xl font-bold text-green-700 mb-4">
          Clean Energy for a Better Future
        </h1>
        <p className="text-lg text-gray-500 mb-8 max-w-xl mx-auto">
          Rolsa Technologies helps you switch to renewable energy, reduce your 
          carbon footprint, and save money.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/solar-consultation" className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition">
            Book a Consultation
          </Link>
          <Link href="/carbon-check" className="border border-green-600 text-green-600 px-6 py-3 rounded-lg hover:bg-green-50 transition">
            Check Your Carbon
          </Link>
        </div>
      </div>

      {/* Services Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        <ServiceCard
          emoji="☀️"
          title="Solar Panels"
          description="Installation and maintenance of solar panels for homes and businesses."
          href="/solar-consultation"
        />
        <ServiceCard
          emoji="⚡"
          title="EV Charging"
          description="Electric vehicle charging station installation and setup."
          href="/solar-consultation"
        />
        <ServiceCard
          emoji="🏠"
          title="Smart Energy"
          description="Smart home energy management systems to reduce your bills."
          href="/solar-consultation"
        />
      </div>

    </div>
  )
}

function ServiceCard({ emoji, title, description, href }) {
  return (
    <Link
      href={href}
      className="block p-6 bg-white rounded-xl border border-gray-200 hover:border-green-400 hover:shadow-md transition"
    >
      <div className="text-4xl mb-3">{emoji}</div>
      <h2 className="text-lg font-semibold text-gray-800 mb-2">{title}</h2>
      <p className="text-sm text-gray-500">{description}</p>
    </Link>
  )
}