import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="max-w-4xl mx-auto px-4 py-20">
        <div className="text-center">
          {/* Logo/Brand */}
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            MyInmo Blog
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Expert insights, market trends, and practical advice for real estate success
          </p>

          {/* Description */}
          <p className="text-lg text-gray-500 mb-12 max-w-xl mx-auto">
            Stay informed with the latest real estate news, investment strategies,
            and tips for buyers, sellers, and investors.
          </p>

          {/* CTA Button */}
          <Link
            href="/blog"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg hover:shadow-xl"
          >
            Explore Our Blog
          </Link>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mt-20">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-blue-600 text-4xl mb-4">📈</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Market Analysis
              </h3>
              <p className="text-gray-600">
                In-depth analysis of real estate market trends and forecasts
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-blue-600 text-4xl mb-4">💡</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Expert Tips
              </h3>
              <p className="text-gray-600">
                Proven strategies from experienced real estate professionals
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-blue-600 text-4xl mb-4">🏡</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Investment Guides
              </h3>
              <p className="text-gray-600">
                Comprehensive guides for building wealth through real estate
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-0 w-full py-6 text-center text-gray-500">
        <p>&copy; 2024 MyInmo. All rights reserved.</p>
      </footer>
    </div>
  );
}
