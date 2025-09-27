export default function Prediction({ crops, onBack }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-6">
      {crops.length > 0 && (
        <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-2xl text-center">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-green-400 text-white rounded-2xl p-6 mb-6 shadow-md">
            <h2 className="text-3xl font-extrabold">
              🌱 AI Prediction Results
            </h2>
            <p className="mt-2 text-green-50 text-sm">
              Based on your soil and environment details, here are the most
              suitable crops for your land.
            </p>
          </div>

          {/* Crop List */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {crops.map((el) => (
              <li
                key={el}
                className="px-4 py-3 bg-green-50 rounded-xl border border-green-200 text-green-800 font-medium shadow-sm hover:bg-green-100 transition"
              >
                🌾 {el}
              </li>
            ))}
          </ul>

          {/* Description */}
          <p className="text-gray-600 mb-6">
            These predictions are tailored to your inputs. Try adjusting soil or
            environmental values to explore how recommendations change.
          </p>

          {/* Back Button */}
          <button
            onClick={onBack}
            className="px-8 py-3 bg-green-600 text-white font-semibold rounded-full shadow-lg hover:bg-green-700 transition transform hover:scale-105"
          >
            🔄 Predict Again
          </button>
        </div>
      )}
    </div>
  );
}
