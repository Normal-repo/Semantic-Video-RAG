# YT Chatbot - Frontend UI

A modern, responsive web-based chat interface for asking questions about YouTube videos using AI-powered QA.

## Features

✨ **Features:**
- 🎨 Modern dark mode UI with glassmorphism design
- 💬 Real-time chat interface for Q&A
- 📹 YouTube video ingestion with Video ID
- 🚀 Fast and responsive interface
- 📱 Mobile-friendly responsive design
- ⌨️ Keyboard shortcuts (Ctrl+Enter to send, Ctrl+K to focus input)
- 🎯 Clean and intuitive UX

## Project Structure

```
frontend/
├── index.html      # Main HTML structure
├── styles.css      # Modern CSS styling
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Getting Started

### Prerequisites

- Your FastAPI backend running on `http://localhost:8000`
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Start the FastAPI backend:**
   ```bash
   cd ..
   uvicorn app.main:app --reload
   ```

   The API will be available at `http://localhost:8000`

2. **Open the frontend:**
   - Open `frontend/index.html` in your browser, or
   - Use a local server for better compatibility:
     ```bash
     # Using Python
     python -m http.server 8001 --directory .
     ```
     Then visit `http://localhost:8001/frontend/`

### Usage

1. **Ingest a Video:**
   - Go to the left sidebar "Add Video" section
   - Enter a YouTube Video ID (e.g., `dQw4w9WgXcQ`)
   - Click "Ingest Video"
   - Wait for the success message

2. **Ask Questions:**
   - Type your question in the chat input box
   - Press Enter or click the Send button
   - The AI will analyze the video content and respond

### How to Get YouTube Video ID

The YouTube Video ID is in the URL:
```
https://www.youtube.com/watch?v=**dQw4w9WgXcQ**
                                    ^^^^^^^^^^^
                                    Video ID
```

## API Endpoints Used

### Backend API (FastAPI)

The frontend communicates with these FastAPI endpoints:

1. **Ingest Video:**
   ```
   POST /ingest_video_link
   Body: { "video_id": "string" }
   Response: { "message": "string" }
   ```

2. **Ask Question:**
   ```
   POST /ask_question
   Body: { "query": "string" }
   Response: { "answer": "string" }
   ```

## Configuration

### API Base URL

If your backend is running on a different URL, update this in `script.js`:

```javascript
const API_BASE_URL = 'http://localhost:8000';
```

### CORS Configuration

The backend includes CORS middleware to allow frontend requests. If you need to restrict access, update `app/main.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Specify allowed origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Keyboard Shortcuts

- **Ctrl+Enter** - Send message while typing
- **Ctrl+K** - Focus on the question input

## Styling Customization

### Color Scheme

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #6366f1;        /* Main accent color */
    --secondary-color: #8b5cf6;      /* Secondary accent */
    --accent-color: #ec4899;         /* Accent highlights */
    --success-color: #10b981;        /* Success messages */
    --error-color: #ef4444;          /* Error messages */
    --bg-primary: #0f172a;           /* Dark background */
    --text-primary: #f1f5f9;         /* Light text */
}
```

### Responsive Breakpoints

The UI is optimized for:
- Desktop: 1024px and above
- Tablet: 768px to 1023px
- Mobile: Below 768px
- Small Mobile: Below 480px

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Tips & Best Practices

1. **Long Videos:** For better results, use high-quality, English-language videos
2. **Specific Questions:** Ask specific questions for better answers
3. **Multi-turn Chat:** Ask follow-up questions to get more details
4. **Error Handling:** If you get CORS errors, ensure the backend is running

## UI Components

### Sidebar
- Video ingestion form
- Status messages
- Statistics panel

### Chat Section
- Message history with auto-scroll
- User and assistant messages with distinct styling
- Loading indicator during API calls
- Input field with send button

### Features
- Markdown support (basic bold, italic, code)
- Auto-scrolling to latest messages
- Loading animations
- Status notifications
- Responsive mobile design

## Development

### Adding Features

1. **Custom Styling:**
   - Modify `styles.css` for design changes
   - Update CSS variables for theme changes

2. **API Integration:**
   - Modify `script.js` functions to change API behavior
   - Add error handling as needed

3. **New Endpoints:**
   - Add POST handlers to `script.js`
   - Create corresponding backend endpoints in FastAPI

## Troubleshooting

### Backend Connection Error
- Ensure FastAPI is running: `uvicorn app.main:app --reload`
- Check if backend is on `http://localhost:8000`
- Check browser console for error messages

### CORS Error
- Make sure CORS middleware is added to FastAPI
- Check allowed origins in backend configuration

### Chat Not Working
- Verify video was ingested successfully
- Check backend console for errors
- Verify API response format

## License

MIT License - Feel free to modify and use as needed.

## Support

For issues or questions, check:
1. Browser console (F12) for error messages
2. Backend console for API errors
3. Ensure backend is running on correct URL
4. Check CORS configuration

---

Made with ❤️ using FastAPI, LangChain, and modern web technologies
