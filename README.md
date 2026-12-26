# Mini Task #4 – CLI File Manager

A terminal-based **File Management System** built using Node.js. It allows users to create, view, update, and delete files directly from the command line using an interactive menu.

## Features

- **Create Files:** Create new files with user-defined names and content.
- **View Files:** Display the files available in the current project directory.
- **Update Files:** Append new content to existing files without removing their previous content.
- **Delete Files:** Delete selected files from the current directory.
- **Interactive CLI Menu:** Navigate between file operations through command-line options.
- **Asynchronous File Operations:** Uses promises and async/await for file handling.

## Tech Stack

- **Runtime:** Node.js
- **Language:** JavaScript (ES Modules)
- **Built-in Modules:**
  - `fs/promises` – Asynchronous file-system operations.
  - `readline` – Command-line input and output.
  - `path` – File path management.
  - `url` – Resolving the current module's file path.

## Project Structure

```text
node-fileCreation/
├── fileCreation.js
└── package.json
```

## How It Works

The application displays an interactive menu with four operations:

| Option | Operation | Description |
|---|---|---|
| 1 | Add a File | Creates a file and writes content into it. |
| 2 | Update a File | Appends new content to an existing file. |
| 3 | Delete a File | Removes the selected file. |
| 4 | Exit | Closes the CLI application. |

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Navigate to the project directory

```bash
cd cli-file-manager
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the application

```bash
node cli.js
```

## Concepts Practiced

- Node.js file-system management.
- Asynchronous programming with async/await.
- Promise-based file operations.
- Reading command-line input using Readline.
- Dynamic file path resolution.
- Creating, reading directory contents, appending, and deleting files.
- JavaScript modules and error handling.

## Author

**Zoya Khan**

- GitHub: [Zoyakhan8](https://github.com/Zoyakhan8)
- LinkedIn: [Profile](https://www.linkedin.com/in/zoya-khan-b3a902388/)
