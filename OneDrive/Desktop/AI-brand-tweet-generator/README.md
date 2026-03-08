# AI Brand Tweet Generator

Generate 10 on-brand tweets instantly! Simply input your brand details, and the app will analyze your brand's voice and create authentic tweets tailored to your style.

## ✨ Features

- 🎯 Intelligent brand voice analysis
- ✦ 10 unique, contextual tweet generations
- 🎨 Modern dark UI with glassmorphism design
- 📱 Fully responsive mobile-friendly design
- 📋 One-click copy tweets to clipboard
- ⚡ Lightning-fast generation (no API delays)
- 🎭 Multiple tweet types (engaging, promotional, witty, informative)
- 💰 **Completely free - no API keys required!**

## 🚀 Features

### Pre-configured Brand Profiles
- Nike (Bold, Motivational)
- Zomato (Witty, Relatable)
- Apple (Minimal, Premium)
- Tesla (Innovative, Disruptive)
- Starbucks (Warm, Community-focused)
- Custom brands with personalized recommendations

## 📋 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5174/`

### 3. Build for Production

```bash
npm run build
npm run preview
```

## 💡 How to Use

1. **Enter Brand Name** (required)
   - e.g., Nike, Zomato, Notion, or any brand name

2. **Enter Industry/Category** (optional)
   - e.g., Sportswear, Food Tech, Productivity

3. **Select Campaign Objective** (optional)
   - Brand Awareness, Product Promotion, Engagement, etc.

4. **Describe Products/Services** (optional)
   - Help the app understand your offerings

5. **Select Brand Tones** (optional)
   - Pick up to 4 tones that match your brand personality
   - e.g., Witty, Bold, Premium, Minimal, etc.

6. **Click "Generate 10 Tweets"**
   - Wait 2 seconds for results
   - Copy any tweet with one click!

## 📁 Project Structure

```
.
├── src/
│   ├── App.jsx              # Main React component with tweet generator
│   └── main.jsx             # React entry point
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
├── package.json             # Dependencies and scripts
├── .gitignore               # Git ignore rules
└── README.md                # Documentation
```

## 🛠 Technologies Used

- **React 18** - UI framework
- **Vite** - Lightning-fast build tool
- **CSS 3** - Modern styling with variables and animations
- **JavaScript ES6+** - Modern JavaScript features

## 🎨 Design Highlights

- **Dark Theme** with purple accent (#7c6dfa)
- **Glassmorphism** UI with backdrop blur effects
- **Smooth Animations** for better UX
- **Mobile Responsive** - works on all devices
- **Copy to Clipboard** - easy sharing functionality

## 🔧 Customization

### Add More Brand Profiles

Edit the `brandProfiles` object in `src/App.jsx`:

```javascript
const brandProfiles = {
  yourBrand: {
    tones: ["Tone1", "Tone2", "Tone3", "Tone4"],
    audience: "Target audience description",
    voice: ["Voice principle 1", "Voice principle 2", ...]
  },
};
```

### Modify Tweet Templates

Update the `tweets` array in `generateMockTweets()` function to customize tweet styles.

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm install` - Install dependencies

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Click Deploy

### Deploy to Netlify

1. Push to GitHub
2. Go to [Netlify](https://netlify.com)
3. Connect your repository
4. Deploy automatically

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 📧 Support

For questions or issues, please open a GitHub issue.

## 🎉 Credits

Built with ❤️ using React and Vite.

---

**Live Demo**: [AI Brand Tweet Generator](http://localhost:5174)
**Repository**: [GitHub](https://github.com/LakshmiNarashima/AI-brand-tweet-generator)
- Make sure you created `.env.local` file in the project root
- Verify the `REACT_APP_ANTHROPIC_API_KEY` is set correctly
- Restart the dev server after adding the key (Vite needs to reload environment variables)

### API Request Failed
- Check your API key is valid and active
- Verify your Anthropic account has credits/quota
- Check browser console for detailed error messages

### No Output After Generation
- Check the browser console (F12) for any JavaScript errors
- Verify the JSON response from Claude is valid
- Try with a different brand name

## Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

## License

MIT

## Support

For issues with the app, check the browser console for detailed error messages. For Anthropic API issues, visit [Anthropic Support](https://support.anthropic.com).
