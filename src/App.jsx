import { useState } from "react";

export default function App() {
  const [link, setLink] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    if (!link.trim()) return setResult({ error: "Please enter a valid link" });

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch(
        `http://localhost:3000/api/download?url=${encodeURIComponent(link)}`
      );
      const data = await res.json();

      if (data.media) setResult(data);
      else setResult({ error: data.error || "No media found." });
    } catch (e) {
      setResult({ error: "Server error. Try again later." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center p-6">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg w-full max-w-md text-center text-white">
        <h1 className="text-3xl font-bold mb-6">🎬 Reels Downloader</h1>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Paste Instagram Reels link..."
            value={link}
            onChange={(e) => setLink(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg text-gray-900 outline-none"
          />
          <button
            onClick={handleDownload}
            disabled={loading}
            className={`font-semibold px-4 py-2 rounded-lg transition-all ${loading
                ? "bg-gray-300 text-gray-600"
                : "bg-white text-pink-600 hover:bg-pink-600 hover:text-white"
              }`}
          >
            {loading ? "Loading..." : "Get Link"}
          </button>
        </div>

        <div className="mt-6 text-center">
          {result?.error && (
            <p className="text-red-300 font-medium">{result.error}</p>
          )}

          {result?.media && (
            <div className="flex flex-col items-center mt-4">
              <video
                src={result.media}
                controls
                className="rounded-xl shadow-md w-64 mb-3"
              />
              <a
                href={result.media}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="mt-3 inline-block bg-white text-pink-600 font-semibold px-4 py-2 rounded-lg hover:bg-pink-600 hover:text-white transition-all"
              >
                Download {result.type}
              </a>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}