# TodoApp - A Modern Task Management Application

A beautiful, modern task management application built with React, Next.js, and Catalyst UI. This project provides a Todoist-like experience with a clean, professional interface.

## 🚀 Features

- **Task Management**: Create, edit, complete, and organize tasks
- **Priority Levels**: Set task priorities (Low, Medium, High) with visual indicators
- **Due Dates**: Track deadlines with smart date detection (Today, Tomorrow, Overdue)
- **Projects**: Organize tasks by projects (Personal, Work, Shopping)
- **Labels**: Tag tasks with custom labels (Urgent, Important, Review)
- **Smart Filtering**: View tasks by status (All, Today, Upcoming, Completed)
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Dark Mode**: Built-in dark mode support

## 🛠️ Tech Stack

- **Frontend**: React 18, Next.js 14, TypeScript
- **UI Framework**: Catalyst UI (Tailwind CSS)
- **Icons**: Heroicons
- **Animations**: Framer Motion
- **Styling**: Tailwind CSS

## 📁 Project Structure

```
├── frontend/                 # Next.js application
│   ├── src/
│   │   ├── app/             # Next.js app router
│   │   ├── components/      # React components
│   │   │   ├── catalyst/    # Catalyst UI components
│   │   │   └── tasks/       # Todo-specific components
│   │   ├── lib/             # Utilities and mock data
│   │   └── types/           # TypeScript type definitions
│   └── package.json
├── catalist/                # Catalyst UI kit (original components)
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd todoapp
```

2. Navigate to the frontend directory:
```bash
cd frontend
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 UI Components

This project uses the official Catalyst UI kit, which provides:

- **Sidebar Layout**: Professional sidebar navigation
- **Form Components**: Input, Select, Button, Fieldset
- **Navigation**: Navbar and Sidebar components
- **Responsive Design**: Mobile-first approach
- **Accessibility**: Built-in accessibility features

## 📱 Features Overview

### Task Management
- ✅ Create new tasks with title, description, priority, and due date
- ✅ Toggle task completion with visual feedback
- ✅ Edit existing tasks (UI ready, functionality can be extended)
- ✅ Delete tasks (can be added)

### Organization
- 📁 **Projects**: Group tasks by project (Personal, Work, Shopping)
- 🏷️ **Labels**: Tag tasks with labels (Urgent, Important, Review)
- 📅 **Due Dates**: Set and track task deadlines
- ⭐ **Priorities**: Mark tasks as Low, Medium, or High priority

### Views & Filtering
- 📋 **All Tasks**: View all incomplete tasks
- 📅 **Today**: Tasks due today
- ⏰ **Upcoming**: Future due tasks
- ✅ **Completed**: All completed tasks

## 🎯 Future Enhancements

- [ ] Task editing functionality
- [ ] Task deletion
- [ ] Drag and drop reordering
- [ ] Search functionality
- [ ] Data persistence (localStorage or database)
- [ ] User authentication
- [ ] Team collaboration features
- [ ] Task templates
- [ ] Recurring tasks

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Catalyst UI](https://catalyst.tailwindui.com/) for the beautiful UI components
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Next.js](https://nextjs.org/) for the React framework
- [Heroicons](https://heroicons.com/) for the icon library

---

Built with ❤️ using Catalyst UI and modern web technologies.
