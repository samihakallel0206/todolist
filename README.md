# 📝 ToDo List App

A modern, clean, and responsive todo list application built with **React** and **Bootstrap**. Available as both a web app and a browser extension!

![React](https://img.shields.io/badge/React-19.0.0-61DAFB?logo=react)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-7952B3?logo=bootstrap)
![License](https://img.shields.io/badge/License-MIT-green)

## 📸 Preview

![ToDo List App Screenshot](./screenshot.png)

> **Note:** Take a screenshot of your app and save it as `screenshot.png` in the root folder to display it here.

## ✨ Features

- ✅ **Add Tasks** - Create new tasks with title and description
- ✏️ **Edit Tasks** - Update existing tasks with a cancel option
- 🗑️ **Delete Tasks** - Remove tasks with confirmation dialog
- ✔️ **Toggle Status** - Mark tasks as done or undone
- 🔍 **Filter Tasks** - View All, Done, or Pending tasks
- 💾 **Persistent Storage** - Tasks saved to localStorage automatically
- 🎨 **Modern UI** - Clean, responsive design with smooth animations
- ♿ **Accessible** - Keyboard navigation and ARIA attributes
- � **Browser Extension** - Use as a Chrome/Edge extension

## � Quick Start

### **Web App**

1. **Clone the repository**

   ```bash
   git clone https://github.com/samihakallel0206/todolist.git
   cd todolist
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### **Browser Extension**

1. **Build the app**

   ```bash
   npm run build
   ```

2. **Install in Chrome/Edge**
   - Open `chrome://extensions/` (or `edge://extensions/`)
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `build/` folder

3. **Use the extension**
   - Click the ToDo List icon in your browser toolbar
   - Your tasks are saved automatically!

## �️ Technologies Used

- **React 19** - UI library with hooks
- **React Bootstrap** - UI components
- **UUID** - Unique ID generation
- **LocalStorage API** - Data persistence
- **CSS3** - Custom styling with design tokens

## �📖 Usage

### Adding a Task

1. Enter a task title (required)
2. Add an optional description
3. Click the **Add** button

### Editing a Task

1. Click on a task to expand it
2. Click the **Edit** button
3. Modify the title or description
4. Click **Update** to save or **Cancel** to discard changes

### Deleting a Task

1. Click on a task to expand it
2. Click the **Delete** button
3. Confirm the deletion in the dialog

### Filtering Tasks

- Click **All** to view all tasks
- Click **Done** to view completed tasks
- Click **To do** to view pending tasks

## 🏗️ Project Structure

```
todolist/
├── public/
│   ├── index.html
│   └── manifest.json        # Browser extension config
├── src/
│   ├── components/
│   │   ├── TaskForm.jsx     # Form for adding/editing tasks
│   │   ├── TaskItem.jsx     # Individual task component
│   │   └── TaskList.jsx     # List container with filters
│   ├── App.js               # Main application component
│   ├── App.css              # Application styles
│   └── index.js             # Application entry point
├── package.json
└── README.md
```

## 🎨 Design System

The app uses a modern design system with CSS custom properties:

- **Colors**: Teal accent (#0d9488) with neutral grays
- **Typography**: Plus Jakarta Sans font family
- **Spacing**: Consistent padding and margins
- **Shadows**: Subtle elevation for depth
- **Animations**: Smooth transitions and hover effects

## 🧪 Available Scripts

### `npm start`

Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm test`

Launches the test runner in interactive watch mode

### `npm run build`

Builds the app for production to the `build/` folder. Use this to create the browser extension.

## 🔧 Configuration

### LocalStorage

Tasks are automatically saved to browser localStorage under the key `"tasks"`. Clear your browser's localStorage to reset the app.

### Customization

Modify CSS custom properties in `App.css` to customize the design:

```css
:root {
  --accent: #0d9488; /* Primary color */
  --bg-page: #f0f4f8; /* Page background */
  --text-primary: #1e293b; /* Main text color */
  /* ... more variables */
}
```

## 🌟 Browser Extension Features

When installed as a browser extension:

- 🚀 **Instant Access** - Click the toolbar icon
- 📴 **Works Offline** - No internet required
- 🔒 **Privacy First** - All data stored locally
- ⚡ **Lightweight** - Fast and efficient

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Samiha Kallel**

- GitHub: [@samihakallel0206](https://github.com/samihakallel0206)

## 🙏 Acknowledgments

- Design inspiration from modern todo apps
- Icons and components from React Bootstrap
- Color palette inspired by Tailwind CSS

---

**Made with ❤️ using React**
