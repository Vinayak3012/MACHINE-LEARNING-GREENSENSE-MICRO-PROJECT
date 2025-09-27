export default function Home({ onFront }) {
  return (
    <div className="text-center max-w-4xl bg-gradient-to-br from-green-50 to-green-100 backdrop-blur-lg p-14 rounded-3xl shadow-2xl border border-green-200 mx-auto">
      {/* Title */}
      <h1 className="text-6xl font-extrabold text-green-700 mb-6 drop-shadow-lg">
        🌾 Smart Crop Predictor
      </h1>

      {/* Tagline */}
      <p className="text-xl text-gray-700 mb-10 leading-relaxed">
        Welcome to the future of farming! Our tool helps{" "}
        <span className="font-semibold text-green-600">
          farmers, students, and researchers
        </span>
        discover the most{" "}
        <span className="font-semibold">profitable and suitable crops</span>
        based on soil conditions, rainfall, temperature, and nutrients.
      </p>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white/80 p-6 rounded-2xl shadow-md border border-green-100">
          <h3 className="text-green-700 font-bold text-xl mb-2">
            🌱 Easy to Use
          </h3>
          <p className="text-gray-600">
            Just enter your soil & environment details. No expertise required!
          </p>
        </div>

        <div className="bg-white/80 p-6 rounded-2xl shadow-md border border-green-100">
          <h3 className="text-green-700 font-bold text-xl mb-2">
            ⚡ AI-Powered
          </h3>
          <p className="text-gray-600">
            Get accurate crop suggestions instantly with machine learning.
          </p>
        </div>

        <div className="bg-white/80 p-6 rounded-2xl shadow-md border border-green-100">
          <h3 className="text-green-700 font-bold text-xl mb-2">
            🌍 Smarter Farming
          </h3>
          <p className="text-gray-600">
            Improve yield, save resources, and make farming sustainable.
          </p>
        </div>
      </div>

      {/* Call-to-Action */}
      <button
        onClick={onFront}
        className="px-12 py-5 bg-gradient-to-r from-green-500 via-green-600 to-green-700 text-white text-2xl font-semibold rounded-full shadow-lg hover:scale-110 hover:from-green-600 hover:via-green-700 hover:to-green-800 transition transform duration-300"
      >
        🚀 Get Started
      </button>

      {/* Small Footer Text */}
      <p className="mt-8 text-gray-500 text-sm">
        🌟 Designed to help farmers and learners make smarter decisions with
        technology.
      </p>
    </div>
  );
}
