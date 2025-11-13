#!/bin/bash
# WEB-LUKAS-PITRIK - Project Initialization Script
# Generated: 2025-09-14 01:01:58

echo "🚀 Initializing web-lukas-pitrik..."

# Create .gitignore
cat > .gitignore << 'EOF'
# Dependencies
node_modules/
__pycache__/
target/
.env*
!.env.example

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
*.log
logs/

# Build outputs
dist/
build/
*.egg-info/

# Database
*.db
*.sqlite*

# Project specific
.local/
temp/
cache/
EOF

# Initialize git repository
git init
git checkout -b main

# Create README.md
cat > README.md << 'EOF'
# Web Lukas Pitrik

Personal website and portfolio

## Quick Start

```bash
# Install dependencies
npm install  # or pip install -r requirements.txt

# Start development
docker-compose up -d

# Run tests
npm test  # or pytest
```

## Architecture

- **Type**: Website
- **Ports**: 3000-3099
- **Tech Stack**: HTML, CSS, JavaScript

## Documentation

See `CLAUDE.md` for complete development guidance.

---
**Independent AI Project - Part of AIProjects Ecosystem**
EOF

# Create docker-compose.yml template
cat > docker-compose.yml << 'EOF'
version: '3.8'
services:
  web_lukas_pitrik:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=development
    volumes:
      - .:/app
      - /app/node_modules
EOF

# Create basic package.json for Node.js projects
if [[ "HTML, CSS, JavaScript" == *"Node.js"* ]] || [[ "HTML, CSS, JavaScript" == *"React"* ]]; then
cat > package.json << 'EOF'
{
  "name": "web-lukas-pitrik",
  "version": "1.0.0",
  "description": "Personal website and portfolio",
  "main": "src/index.js",
  "scripts": {
    "start": "node src/index.js",
    "dev": "nodemon src/index.js",
    "test": "jest",
    "build": "webpack --mode=production",
    "lint": "eslint src/"
  },
  "dependencies": {},
  "devDependencies": {
    "nodemon": "^3.0.1",
    "jest": "^29.0.0"
  }
}
EOF
fi

# Create requirements.txt for Python projects
if [[ "HTML, CSS, JavaScript" == *"Python"* ]]; then
cat > requirements.txt << 'EOF'
# Core dependencies for web-lukas-pitrik
flask>=2.0.0
requests>=2.28.0
python-dotenv>=0.19.0

# Development dependencies
pytest>=7.0.0
flake8>=5.0.0
black>=22.0.0
EOF
fi

echo "✅ web-lukas-pitrik repository initialized successfully!"
echo "📁 Location: $(pwd)"
echo "🔗 Port range: 3000-3099"
echo "🚀 Main service: http://localhost:3000"
