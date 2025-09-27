import axios from "axios";
import { useState } from "react";
export default function Form({ getValues }) {
  const [loading, setLoading] = useState(false);
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.target);
    const path = "http://localhost:5000/api/prediction";
    let input_data = {
      N_kg_per_ha: parseFloat(formData.get("nitrogen")),
      P_kg_per_ha: parseFloat(formData.get("phosphorus")),
      K_kg_per_ha: parseFloat(formData.get("potassium")),
      pH: parseFloat(formData.get("ph")),
      soil_temp_c: parseFloat(formData.get("soilTemp")),
      soil_humidity_percent: parseFloat(formData.get("soilHumidity")),
      env_temp_c: parseFloat(formData.get("envTemp")),
      env_humidity_percent: parseFloat(formData.get("envHumidity")),
      env_pollution_ppm: parseFloat(formData.get("pollution")),
      env_gasses_co2_ppm: parseFloat(formData.get("co2")),
      altitude_m: parseFloat(formData.get("altitude")),
      light_intensity_lux: parseFloat(formData.get("light")),
      pressure_hpa: parseFloat(formData.get("pressure")),
      district: formData.get("district"),
      location: formData.get("location"),
      season: formData.get("season"),
    };
    try {
      const res = await axios.post(path, input_data);
      const prediction = res.data.prediction[0];
      //call parent function
      getValues(prediction);
    } catch (e) {
      console.log("axios error", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-6">
      <div className="bg-white/90 backdrop-blur-xl shadow-2xl rounded-3xl p-10 w-full max-w-6xl border border-green-100">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-green-700 drop-shadow-sm">
            🌱 AI Crop Prediction
          </h1>
          <p className="text-gray-600 mt-2 text-lg">
            Provide soil & environment data and let AI suggest the most{" "}
            <span className="font-semibold text-green-600">suitable crops</span>
            .
          </p>
        </div>

        <div className="relative">
          {/* Form */}
          <form
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            onSubmit={handleFormSubmit}
          >
            {/* Nitrogen */}
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="nitrogen"
              >
                Nitrogen (N) Kg/ha
              </label>
              <input
                className="w-full border rounded-xl px-4 py-2 shadow-sm focus:ring-2 focus:ring-green-500 outline-none"
                type="number"
                name="nitrogen"
                id="nitrogen"
                step="any"
                placeholder="e.g. 50–150"
              />
            </div>

            {/* Phosphorus */}
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="phosphorus"
              >
                Phosphorus (P) Kg/ha
              </label>
              <input
                className="w-full border rounded-xl px-4 py-2 shadow-sm focus:ring-2 focus:ring-green-500 outline-none"
                type="number"
                name="phosphorus"
                id="phosphorus"
                step="any"
                placeholder="e.g. 10–90"
              />
            </div>

            {/* Potassium */}
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="potassium"
              >
                Potassium (K) Kg/ha
              </label>
              <input
                className="w-full border rounded-xl px-4 py-2 shadow-sm focus:ring-2 focus:ring-green-500 outline-none"
                type="number"
                name="potassium"
                id="potassium"
                step="any"
                placeholder="e.g. 20–120"
              />
            </div>

            {/* pH */}
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="ph"
              >
                Soil pH
              </label>
              <input
                className="w-full border rounded-xl px-4 py-2 shadow-sm focus:ring-2 focus:ring-green-500 outline-none"
                type="number"
                name="ph"
                id="ph"
                step="any"
                placeholder="e.g. 5.5 – 7.5"
              />
            </div>

            {/* Soil Temp */}
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="soilTemp"
              >
                Soil Temp (°C)
              </label>
              <input
                className="w-full border rounded-xl px-4 py-2 shadow-sm"
                type="number"
                name="soilTemp"
                id="soilTemp"
                step="any"
                placeholder="e.g. 20–35"
              />
            </div>

            {/* Soil Humidity */}
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="soilHumidity"
              >
                Soil Humidity (%)
              </label>
              <input
                className="w-full border rounded-xl px-4 py-2 shadow-sm"
                type="number"
                name="soilHumidity"
                id="soilHumidity"
                step="any"
                placeholder="e.g. 30–70"
              />
            </div>

            {/* Env Temp */}
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="envTemp"
              >
                Env Temp (°C)
              </label>
              <input
                className="w-full border rounded-xl px-4 py-2 shadow-sm"
                type="number"
                name="envTemp"
                id="envTemp"
                step="any"
                placeholder="e.g. 20–38"
              />
            </div>

            {/* Env Humidity */}
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="envHumidity"
              >
                Env Humidity (%)
              </label>
              <input
                className="w-full border rounded-xl px-4 py-2 shadow-sm"
                type="number"
                name="envHumidity"
                id="envHumidity"
                step="any"
                placeholder="e.g. 40–80"
              />
            </div>

            {/* Pollution */}
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="pollution"
              >
                Pollution (ppm)
              </label>
              <input
                className="w-full border rounded-xl px-4 py-2 shadow-sm"
                type="number"
                name="pollution"
                id="pollution"
                step="any"
                placeholder="e.g. 10–150"
              />
            </div>

            {/* CO2 */}
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="co2"
              >
                CO₂ (ppm)
              </label>
              <input
                className="w-full border rounded-xl px-4 py-2 shadow-sm"
                type="number"
                name="co2"
                id="co2"
                step="any"
                placeholder="e.g. 300–700"
              />
            </div>

            {/* Altitude */}
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="altitude"
              >
                Altitude (m)
              </label>
              <input
                className="w-full border rounded-xl px-4 py-2 shadow-sm"
                type="number"
                name="altitude"
                id="altitude"
                step="any"
                placeholder="e.g. 50–1500"
              />
            </div>

            {/* Light */}
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="light"
              >
                Light (lux)
              </label>
              <input
                className="w-full border rounded-xl px-4 py-2 shadow-sm"
                type="number"
                name="light"
                id="light"
                step="any"
                placeholder="e.g. 5000–20000"
              />
            </div>

            {/* Pressure */}
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="pressure"
              >
                Pressure (hPa)
              </label>
              <input
                className="w-full border rounded-xl px-4 py-2 shadow-sm"
                type="number"
                name="pressure"
                id="pressure"
                step="any"
                placeholder="e.g. 900–1100"
              />
            </div>

            {/* District */}
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="district"
              >
                District
              </label>
              <select
                className="w-full border rounded-xl px-4 py-2 shadow-sm"
                name="district"
                id="district"
                required
              >
                <option value="">-- Select --</option>
                <option value="raigad">Raigad</option>
                <option value="nashik">Nashik</option>
              </select>
            </div>

            {/* Location */}
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="location"
              >
                Location
              </label>
              <select
                className="w-full border rounded-xl px-4 py-2 shadow-sm"
                name="location"
                id="location"
                required
              >
                <option value="">-- Select --</option>
                <option value="niphad/yeola">Niphad/Yeola</option>
                <option value="karjat">Karjat</option>
                <option value="roha/mangoan">Roha/Mangoan</option>
                <option value="igatpuri">Igatpuri (Ghat Zone)</option>
                <option value="baglan/kalwan">Baglan/Kalwan</option>
              </select>
            </div>

            {/* Season */}
            <div>
              <label
                className="block text-sm font-medium text-gray-700 "
                htmlFor="season"
              >
                Season
              </label>
              <select
                className="w-full border rounded-xl px-4 py-2 shadow-sm"
                name="season"
                id="season"
                required
              >
                <option value="">-- Select --</option>
                <option value="summer">Summer</option>
                <option value="monsoon">Monsoon</option>
                <option value="winter">Winter</option>
              </select>
            </div>

            {/* Predict Button */}
            <div className="col-span-full flex justify-center">
              <button
                type="submit"
                className="px-10 py-3 bg-gradient-to-r from-green-500 to-green-700 text-white font-semibold rounded-full shadow-lg hover:scale-105 hover:from-green-600 hover:to-green-800 transition transform duration-200"
              >
                🚀 Predict Suitable Crops
              </button>
            </div>
          </form>
        </div>

        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-sm rounded-3xl">
            <div className="flex flex-col items-center">
              {/* Spinner */}
              <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-4 text-green-700 font-semibold">Predicting...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
