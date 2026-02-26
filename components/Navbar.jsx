import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <Link href="/" className="text-xl font-bold text-green-700">
          🌱 Rolsa Technologies
        </Link>

        <div className="flex items-center gap-6 text-sm">
          <Link href="/solar-consultation" className="text-gray-600 hover:text-green-700">
            Solar
          </Link>
          <Link href="/carbon-check" className="text-gray-600 hover:text-green-700">
            Carbon Check
          </Link>
          <Link href="/green-stories" className="text-gray-600 hover:text-green-700">
            Green Stories
          </Link>
          <Link href="/auth/login" className="text-gray-600 hover:text-green-700">
            Log In
          </Link>
          <Link href="/auth/signup" className="bg-green-600 text-white px-4 py-1.5 rounded-lg hover:bg-green-700 transition">
            Sign Up
          </Link>
        </div>

      </div>
    </nav>
  )
}