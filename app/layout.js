import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata = {
  title: 'Rolsa Technologies',
  description: 'Renewable energy and sustainable technology solutions',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        <main className="max-w-5xl mx-auto px-6 py-10">
        {children}
      </main>
      </body>
    </html>
  )
}