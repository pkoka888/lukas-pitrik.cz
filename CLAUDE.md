# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Web Lukas Pitrik - Personal website and portfolio

Personal website and portfolio - an independent AI project with dedicated architecture and isolated operations.

## Essential Commands

### Development
```bash
# Project-specific development commands
# Start development environment
docker-compose up -d

# Run tests
npm test  # or pytest for Python projects

# Build project
npm run build  # or python setup.py build
```

### Testing
```bash
# Run project tests
npm run test              # JavaScript/Node.js projects
pytest tests/            # Python projects
cargo test               # Rust projects

# Integration testing
npm run test:integration
```

## Architecture

### System Overview
- **Type**: Website
- **Technology Stack**: HTML, CSS, JavaScript
- **Architecture**: Independent microservices with dedicated data layer

### Port Configuration
- **Port Range**: 3000-3099
- **Main Service**: 3000
- **Additional Services**: 3000-3050

### Service Dependencies
This project operates independently with its own:
- Database connections (no shared databases)
- Cache layers (isolated Redis instances if needed)
- File storage (project-specific directories)
- API endpoints (unique port range)

## Dependencies

### Required Software
- Docker & Docker Compose for containerization
- Git for version control
- Node.js 18+ (if applicable)
- Python 3.8+ (if applicable)
- Rust toolchain (if applicable)

### External Services
- Only external APIs and services OUTSIDE the AIProjects ecosystem
- NO internal AIProjects dependencies
- NO shared resources with other projects

## Development Notes

### Project-Specific Guidelines
- Maintain complete independence from other AIProjects
- Use dedicated port range 3000-3099 only
- All configuration in project-specific files
- No cross-project file system access
- Independent testing and deployment

### Security Guidelines
- All secrets in project-specific environment files
- No shared authentication tokens
- Independent database connections
- Isolated network configurations

## Study Requests

### Request Studies from Claude Gems Hub
If you need architectural analysis, security auditing, or performance optimization:

1. **Create GitHub Issue** in claude-gems-hub repository
2. **Use template**: `[STUDY_TYPE] - WEB-LUKAS-PITRIK - [DESCRIPTION]`
3. **Include context**: What you need, why, expected outcome
4. **Check claude-gems-hub CHANGELOG.md** for results

### Available Study Types
- **Architecture Analysis**: System design review and optimization
- **Security Audit**: Security vulnerability assessment
- **Performance Optimization**: Performance bottleneck identification
- **Integration Planning**: External service integration guidance
- **Code Quality Review**: Code quality and maintainability assessment

## Communication Protocol

### With Claude Gems Hub
**Communication Method**: GitHub Issues ONLY
- **No direct file system access** to other projects
- **No shared databases** or Redis instances
- **No direct integration code** in this repository

### Project Updates
1. **Monitor claude-gems-hub CHANGELOG.md** for:
   - New gems available for website projects
   - Study results for this project
   - Best practices updates
   - Security advisories

2. **Request assistance via GitHub Issues**:
   - Template: `[ASSISTANCE] - WEB-LUKAS-PITRIK - [BRIEF_DESCRIPTION]`
   - Include: Current status, specific need, expected outcome

## Emergency Procedures

### System Recovery
```bash
# Stop all services
docker-compose down

# Clear volumes if needed (WARNING: data loss)
docker-compose down -v

# Restart clean
docker-compose up -d --build
```

### Backup Procedures
```bash
# Backup project data (implement project-specific backup)
# No shared backup systems - project maintains own backups
```

## Health Checks

### Service Validation
```bash
# Check main service
curl http://localhost:3000/health

# Check all project services
docker-compose ps

# View logs
docker-compose logs -f [service-name]
```

### Independence Validation
- [ ] No imports from other AIProjects
- [ ] No shared port usage
- [ ] No direct file system access to other projects
- [ ] No shared database connections
- [ ] All dependencies listed in project files only

---

**🎯 PROJECT INDEPENDENCE GUARANTEED**
- **No cross-project contamination**
- **Independent development and deployment**
- **Dedicated resource allocation**
- **Isolated testing and validation**

**📞 Support via claude-gems-hub GitHub Issues only**
