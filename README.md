# 🎬 AI Video Studio

A local-first, full-stack AI video automation and editing platform built with **React 19**, **Vite**, **Tailwind CSS**, and **Python FastAPI**. Generate scripts, synthesize previewable voice-overs, transcribe auto-captions, and render vertical 9:16 Reels/Shorts end-to-end on your machine.

---

## ✨ Features

* **🎙️ Voice-Over Studio (`edge-tts`):** Generate natural AI voice-overs from scripts with a dedicated Voice tab featuring demo playback, download, disk deletion, and post-generation speed control.
* **📝 Auto-Captions (`faster-whisper`):** Local speech-to-text transcription and synced subtitle generation for vertical and widescreen clips.
* **🤖 AI Script & Media Integration:** Connects with the **Google Gemini API** for script generation and **Google Flow (`flow-mcp`)** for automated AI media workflows.
* **🎞️ 9:16 Video Rendering & Editing:** Automated clip assembly, separate audio track mixing, muted clip audio, facecam layouts, custom thumbnails, and MP4 export via **FFmpeg** and **MoviePy**.
* **📥 Media Ingestion (`yt-dlp`):** Import and clip video sources directly into your local workspace.
* **🚀 Social Publishing:** Built-in support for **YouTube Data API v3** and **Instagram Graph API** (with optional `cloudflared` tunnel support for public media URLs).
* **💾 Local-First Storage:** All projects, raw footage, voice-overs, and exports stay on your local filesystem with lightweight JSON state management.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite, Tailwind CSS |
| **Backend** | Python, FastAPI, Uvicorn |
| **Video & Audio** | FFmpeg, MoviePy, `yt-dlp`, `faster-whisper`, `edge-tts` |
| **AI & APIs** | Google Gemini API, Google Flow (`flow-mcp`), YouTube Data API v3, Instagram Graph API |
| **Networking** | `cloudflared` (for exposing local media webhooks/URLs when needed) |

---

## 📋 Prerequisites

Before you begin, make sure you have the following installed on your machine:

* **Node.js** (v18 or higher) & `npm`
* **Python** (v3.10 or higher) & `pip`
* **FFmpeg** installed and added to your system `PATH`
  * **macOS:** `brew install ffmpeg`
  * **Ubuntu/Debian:** `sudo apt update && sudo apt install ffmpeg`
  * **Windows:** `winget install Gyan.FFmpeg`
* **API Keys** (depending on which integrations you use):
  * Google Gemini API Key (required for AI scripting)
  * YouTube Data API v3 credentials (optional, for YouTube uploads)
  * Instagram Graph API token (optional, for Instagram publishing)

---

## 🚀 Quick Start & Installation

### 1. Clone the Repository
```bash
git clone [https://github.com/](https://github.com/)<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Configure Environment Variables
Copy the example environment file (or create a `.env` file in your backend root) and fill in your API keys:

```env
# Required for AI script generation
GEMINI_API_KEY=your_gemini_api_key_here

# Optional: Social Publishing
YOUTUBE_CLIENT_SECRETS_FILE=client_secret.json
INSTAGRAM_ACCESS_TOKEN=your_instagram_graph_token
INSTAGRAM_ACCOUNT_ID=your_instagram_business_account_id

# Optional: Server Config
BACKEND_PORT=8000
FRONTEND_PORT=5173
```

### 3. Backend Setup (Python FastAPI)
```bash
cd backend

# Create and activate a virtual environment
python3 -m venv venv
source venv/bin/activate        # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the FastAPI server
uvicorn main:app --reload --port 8000
```
The API will be available at `http://localhost:8000` (interactive docs at `http://localhost:8000/docs`).

### 4. Frontend Setup (React + Vite)
Open a new terminal window:
```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```
Open the URL shown in your terminal (typically `http://localhost:5173`).

---

## 📁 Project Structure

```text
ai-video-studio/
├── backend/
│   ├── main.py              # FastAPI entry point & API routes
│   ├── requirements.txt     # Python dependencies
│   ├── data/                # Local JSON state files
│   ├── raw_footage/         # Uploaded clips & generated voice-overs
│   └── exports/             # Rendered 9:16 / 16:9 MP4 outputs
├── frontend/
│   ├── src/
│   │   ├── components/      # UI components (Voice tab, Editor, Timeline)
│   │   ├── App.jsx          # Main application layout
│   │   └── main.jsx         # React entry point
│   ├── package.json
│   └── vite.config.js
├── .env.example
└── README.md
```

---

## 🎯 How to Use (Typical Workflow)

1. **Generate or Paste a Script:** Use the Gemini integration or enter your own script for your Reel or Short.
2. **Create a Voice-Over (`Voice` Tab):**
   * Pick a voice (e.g., *Christopher*, *Aria*, *Andrew*, *Ava*, *Neerja*, *Prabhat*).
   * Preview the demo audio, adjust playback speed if needed, and download or delete generated files straight from disk.
3. **Add Visuals & Audio:**
   * Place generated voice-overs and raw clips into `raw_footage/` (or upload via the UI).
   * Optionally mute original clip audio and mix in separate background music tracks.
4. **Transcribe & Caption:** Run `faster-whisper` to generate synced auto-captions.
5. **Render & Export:** Export the final 9:16 vertical MP4 into the `exports/` folder (ready for Instagram Reels or YouTube Shorts).
6. **Publish:** Upload directly using the configured YouTube or Instagram Graph API integration (use `cloudflared` if Instagram needs a temporary public URL to fetch the video file).

---

## 🩺 Troubleshooting

* **`ffmpeg: command not found`:** Ensure FFmpeg is installed and available in your terminal (`ffmpeg -version`). Restart your terminal/IDE after installing.
* **Slow Transcription (`faster-whisper`):** The first run downloads the selected Whisper model weights locally. Use `tiny` or `base` for faster CPU processing, or enable CUDA if you have an NVIDIA GPU.
* **CORS or Connection Errors:** Confirm the FastAPI server is running on port `8000` and that your frontend API base URL matches it.
* **Disk Space Management:** Old drafts and intermediate MP4s accumulate in `exports/` and `raw_footage/`. Use the built-in delete controls in the UI or clear unused files periodically.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
1. Fork the project
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.
