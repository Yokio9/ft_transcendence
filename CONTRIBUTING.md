# Contributing to ft_transcendence

Thank you for your interest in contributing to ft_transcendence! This document provides guidelines and information about how to contribute to this project.

## Table of Contents
- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Pull Request Process](#pull-request-process)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)

## Code of Conduct

This is a 42 School project. Please be respectful and collaborative with all team members.

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/Rodrigotari1/ft_transcendence.git
   cd ft_transcendence
   ```

2. **Set up your environment**
   ```bash
   # Copy environment example file
   cp .env.example .env
   
   # Start PostgreSQL database
   docker-compose up -d
   ```

3. **Install dependencies**
   ```bash
   # Backend
   cd backend
   npm install
   
   # Frontend
   cd ../frontend
   npm install
   ```

4. **Run the development servers**
   ```bash
   # Backend (in backend directory)
   npm run dev
   
   # Frontend (in frontend directory)
   npm run dev
   ```

## Pull Request Process

### What makes a good Pull Request?

A good pull request should:
- **Be focused**: Address one feature or bug fix at a time
- **Be well-documented**: Include clear descriptions of what and why
- **Be tested**: Ensure your changes work as expected
- **Follow conventions**: Match the existing code style and structure
- **Be reviewed**: Be open to feedback and suggestions

### Creating a Pull Request

1. **Create a new branch** from `main` with a descriptive name:
   ```bash
   git checkout -b feature/add-user-authentication
   # or
   git checkout -b fix/resolve-login-bug
   ```

2. **Make your changes** following our coding standards

3. **Commit your changes** with clear, descriptive messages:
   ```bash
   git add .
   git commit -m "Add user authentication with JWT"
   ```

4. **Push your branch** to the repository:
   ```bash
   git push origin feature/add-user-authentication
   ```

5. **Open a Pull Request** on GitHub:
   - Provide a clear title describing the change
   - Fill out the PR template with all relevant information
   - Link any related issues
   - Request reviews from team members

### Pull Request Review Process

- All PRs require at least **one approval** before merging
- Address all review comments before merging
- Keep the PR updated with the latest changes from `main`
- Ensure all CI checks pass (if applicable)

### After Your PR is Merged

- Delete your feature branch to keep the repository clean
- Pull the latest changes from `main` before starting new work

## Development Workflow

### Branch Naming Convention

Use descriptive branch names that indicate the type and purpose:
- `feature/` - New features (e.g., `feature/add-game-lobby`)
- `fix/` - Bug fixes (e.g., `fix/resolve-score-calculation`)
- `refactor/` - Code refactoring (e.g., `refactor/improve-api-structure`)
- `docs/` - Documentation updates (e.g., `docs/update-readme`)

### Commit Message Guidelines

Write clear, concise commit messages:
- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters or less
- Reference issues and pull requests when relevant

**Examples:**
```
Add user authentication endpoint
Fix database connection timeout issue
Refactor game logic for better performance
Update README with setup instructions
```

## Coding Standards

### General Guidelines

- Write clean, readable, and maintainable code
- Follow the existing code style and patterns
- Add comments for complex logic
- Keep functions small and focused
- Use meaningful variable and function names

### TypeScript/JavaScript

- Use TypeScript for type safety
- Follow ESLint configuration
- Use `const` and `let` instead of `var`
- Prefer arrow functions for callbacks
- Use async/await for asynchronous operations

### Backend (Node.js)

- Follow RESTful API conventions
- Use Prisma for database operations
- Handle errors appropriately
- Validate input data
- Write secure code (sanitize inputs, use parameterized queries)

### Frontend (Next.js/React)

- Use functional components with hooks
- Follow React best practices
- Keep components small and reusable
- Use proper state management
- Ensure responsive design

## Questions?

If you have any questions about contributing, feel free to:
- Open an issue for discussion
- Ask team members directly
- Review existing PRs for examples

Thank you for contributing to ft_transcendence! 🚀
