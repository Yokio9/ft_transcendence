# ft_transcendence

*This project has been created as part of the 42 curriculum by [login1], [login2], [login3], [login4].*

## About

ft_transcendence is a real-time web application project from 42 School curriculum. This project involves building a full-stack web application with modern technologies.

## Tech Stack

- **Frontend**: Next.js, React, TypeScript
- **Backend**: Node.js, TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Infrastructure**: Docker, Nginx

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- Docker and Docker Compose
- Git

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Rodrigotari1/ft_transcendence.git
   cd ft_transcendence
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env
   ```

3. Start the PostgreSQL database:
   ```bash
   docker-compose up -d
   ```

4. Install dependencies and run the application:
   ```bash
   # Backend
   cd backend
   npm install
   npm run dev

   # Frontend (in another terminal)
   cd frontend
   npm install
   npm run dev
   ```

## Contributing

We welcome contributions from all team members! Please read our [CONTRIBUTING.md](CONTRIBUTING.md) guide to learn about:
- How to set up your development environment
- Our pull request process and best practices
- Coding standards and guidelines
- Branch naming conventions

### Quick Start for Contributors

1. Create a feature branch: `git checkout -b feature/your-feature-name`
2. Make your changes following our coding standards
3. Commit with clear messages: `git commit -m "Add your feature"`
4. Push your branch: `git push origin feature/your-feature-name`
5. Open a Pull Request using our PR template

## Project Structure

```
ft_transcendence/
├── backend/          # Node.js backend API
├── frontend/         # Next.js frontend application
├── nginx/            # Nginx configuration
├── .github/          # GitHub templates and workflows
└── docker-compose.yml # Docker services configuration
```

## Development Status

🚧 Work in progress...

## License

This project is part of the 42 School curriculum.

