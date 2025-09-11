export interface DocumentTemplate {
  id: string
  name: string
  description: string
  category: string
  content: string
  icon: string
}

export const documentTemplates: DocumentTemplate[] = [
  {
    id: 'blog-post',
    name: 'Blog Post',
    description: 'Perfect structure for blog articles with SEO-friendly headings',
    category: 'Content',
    icon: '📝',
    content: `# Blog Post Title

*Published: ${new Date().toLocaleDateString()}*

## Introduction

Write a compelling introduction that hooks your readers and clearly states what they'll learn from this post.

## Main Content

### Key Point 1

Explain your first main point with supporting details, examples, or data.

### Key Point 2

Develop your second main point. Use:

- Bullet points for lists
- **Bold text** for emphasis
- *Italics* for subtle emphasis
- \`code snippets\` when relevant

### Key Point 3

Continue building your argument or tutorial with clear, actionable information.

## Code Examples (if applicable)

\`\`\`javascript
// Example code block
function example() {
  console.log("Hello, world!");
}
\`\`\`

## Conclusion

Summarize your key points and provide next steps or call-to-action for readers.

---

**Tags:** #blog #content #writing

**Meta Description:** [Write a 150-160 character description for SEO]`
  },
  {
    id: 'readme',
    name: 'README.md',
    description: 'Complete README template for open source projects',
    category: 'Development',
    icon: '📋',
    content: `# Project Name

*A brief, compelling description of what your project does*

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)

## 🚀 Features

- ✅ Feature 1
- ✅ Feature 2  
- ✅ Feature 3
- 🔄 Upcoming feature

## 📦 Installation

\`\`\`bash
# Clone the repository
git clone https://github.com/username/project-name.git

# Navigate to the project directory
cd project-name

# Install dependencies
npm install
\`\`\`

## 🛠️ Usage

\`\`\`javascript
// Basic usage example
import { ProjectName } from 'project-name';

const instance = new ProjectName();
instance.doSomething();
\`\`\`

## 📖 API Documentation

### Method 1

\`\`\`javascript
methodName(parameter1, parameter2)
\`\`\`

**Parameters:**
- \`parameter1\` (string): Description
- \`parameter2\` (number): Description

**Returns:** Description of return value

## 🤝 Contributing

1. Fork the project
2. Create a feature branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to the branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Thanks to contributors
- Inspiration sources
- Libraries used`
  },
  {
    id: 'documentation',
    name: 'Technical Documentation',
    description: 'Comprehensive documentation structure for technical projects',
    category: 'Development',
    icon: '📚',
    content: `# Technical Documentation

## Overview

Brief overview of the system, its purpose, and key benefits.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Architecture](#architecture)
3. [API Reference](#api-reference)
4. [Configuration](#configuration)
5. [Troubleshooting](#troubleshooting)

## Getting Started

### Prerequisites

List the requirements:
- Node.js >= 14.0.0
- npm or yarn
- Other dependencies

### Quick Start

\`\`\`bash
# Step-by-step setup
npm install
npm run dev
\`\`\`

## Architecture

### System Overview

Describe the high-level architecture.

### Components

#### Component 1
- **Purpose:** What it does
- **Dependencies:** What it relies on
- **Configuration:** How to configure it

#### Component 2
- **Purpose:** What it does
- **Dependencies:** What it relies on
- **Configuration:** How to configure it

## API Reference

### Authentication

\`\`\`http
POST /api/auth/login
Content-Type: application/json

{
  "username": "string",
  "password": "string"
}
\`\`\`

### Endpoints

#### GET /api/users

Returns a list of users.

**Parameters:**
- \`limit\` (number, optional): Maximum number of results
- \`offset\` (number, optional): Pagination offset

**Response:**
\`\`\`json
{
  "users": [...],
  "total": 100
}
\`\`\`

## Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| \`PORT\` | Server port | 3000 |
| \`DATABASE_URL\` | Database connection string | - |

### Config Files

\`\`\`yaml
# config.yml
server:
  port: 3000
  host: localhost
\`\`\`

## Troubleshooting

### Common Issues

#### Issue 1: Connection timeout
**Symptoms:** Application fails to connect
**Solution:** Check network configuration

#### Issue 2: High memory usage
**Symptoms:** Application crashes with OOM
**Solution:** Increase memory allocation

### Getting Help

- [Issue Tracker](https://github.com/username/project/issues)
- [Discussions](https://github.com/username/project/discussions)
- [Email Support](mailto:support@example.com)`
  },
  {
    id: 'meeting-notes',
    name: 'Meeting Notes',
    description: 'Structured template for productive meeting documentation',
    category: 'Productivity',
    icon: '🤝',
    content: `# Meeting Notes: [Meeting Title]

**Date:** ${new Date().toLocaleDateString()}
**Time:** [Start Time] - [End Time]
**Location:** [Location/Platform]

## Attendees

- [Name] - [Role]
- [Name] - [Role]
- [Name] - [Role]

## Agenda

1. [Agenda Item 1]
2. [Agenda Item 2]
3. [Agenda Item 3]

## Discussion Points

### [Topic 1]

**Discussion:**
- Key points discussed
- Different perspectives shared
- Challenges identified

**Decisions:**
- ✅ Decision made
- ✅ Another decision

### [Topic 2]

**Discussion:**
- Summary of discussion

**Decisions:**
- ✅ Outcome reached

## Action Items

| Task | Owner | Due Date | Status |
|------|-------|----------|--------|
| [Specific action item] | [Name] | [Date] | 🔄 In Progress |
| [Another action item] | [Name] | [Date] | ⏳ Pending |

## Next Steps

1. [Immediate next step]
2. [Follow-up meeting scheduled]
3. [Documentation to be shared]

## Notes & Additional Information

- [Any additional context]
- [Links to relevant resources]
- [Follow-up questions]

---

**Next Meeting:** [Date and Time]
**Prepared by:** [Your Name]`
  },
  {
    id: 'project-proposal',
    name: 'Project Proposal',
    description: 'Professional project proposal template for business or development',
    category: 'Business',
    icon: '💼',
    content: `# Project Proposal: [Project Name]

**Prepared for:** [Client/Stakeholder Name]
**Prepared by:** [Your Name/Company]
**Date:** ${new Date().toLocaleDateString()}

## Executive Summary

A concise overview of the project, its objectives, and expected outcomes.

## Problem Statement

### Current Situation
Describe the current state and challenges that need to be addressed.

### Pain Points
- Issue 1: Impact and consequences
- Issue 2: Impact and consequences
- Issue 3: Impact and consequences

## Proposed Solution

### Approach
Detailed explanation of how you plan to solve the problem.

### Key Features
1. **Feature 1**: Description and benefits
2. **Feature 2**: Description and benefits
3. **Feature 3**: Description and benefits

### Technical Requirements
- Requirement 1
- Requirement 2
- Requirement 3

## Project Scope

### In Scope
- ✅ Deliverable 1
- ✅ Deliverable 2
- ✅ Deliverable 3

### Out of Scope
- ❌ Future enhancement 1
- ❌ Future enhancement 2

## Timeline & Milestones

| Phase | Duration | Deliverables | Target Date |
|-------|----------|--------------|-------------|
| Phase 1: Planning | 2 weeks | Project plan, wireframes | [Date] |
| Phase 2: Development | 6 weeks | Core functionality | [Date] |
| Phase 3: Testing | 2 weeks | Quality assurance | [Date] |
| Phase 4: Deployment | 1 week | Live system | [Date] |

## Budget Estimate

| Item | Cost | Notes |
|------|------|-------|
| Development | $XX,XXX | [Details] |
| Design | $X,XXX | [Details] |
| Testing | $X,XXX | [Details] |
| **Total** | **$XX,XXX** | |

## Success Metrics

- **Performance**: Target metrics
- **User Satisfaction**: Measurement criteria
- **Business Impact**: Expected outcomes

## Risk Assessment

| Risk | Probability | Impact | Mitigation Strategy |
|------|-------------|--------|-------------------|
| Technical challenges | Medium | High | Regular code reviews, prototyping |
| Timeline delays | Low | Medium | Buffer time in schedule |

## Next Steps

1. **Review & Approval**: [Timeline]
2. **Contract Signing**: [Timeline]
3. **Project Kickoff**: [Timeline]

---

**Contact Information:**
- Email: [your.email@company.com]
- Phone: [Phone Number]
- LinkedIn: [Profile URL]`
  },
  {
    id: 'task-list',
    name: 'Task List',
    description: 'Organized task management with priorities and tracking',
    category: 'Productivity',
    icon: '✅',
    content: `# Task List: [Project/Week Name]

**Created:** ${new Date().toLocaleDateString()}
**Last Updated:** ${new Date().toLocaleDateString()}

## 🔥 High Priority

- [ ] **Critical task 1** - Due: [Date]
  - Subtask 1
  - Subtask 2
- [ ] **Critical task 2** - Due: [Date]
  - Details and requirements

## 🟡 Medium Priority

- [ ] Important task 1 - Due: [Date]
- [ ] Important task 2 - Due: [Date]
- [ ] Important task 3 - Due: [Date]

## 🟢 Low Priority

- [ ] Nice-to-have task 1
- [ ] Nice-to-have task 2
- [ ] Future enhancement

## ✅ Completed Tasks

- [x] ~~Completed task 1~~ - *Completed: [Date]*
- [x] ~~Completed task 2~~ - *Completed: [Date]*

## 📝 Notes

### Blockers
- [ ] Waiting for feedback from [Person]
- [ ] Pending approval for [Item]

### Ideas for Later
- Idea 1
- Idea 2
- Idea 3

## 📊 Progress Summary

**Total Tasks:** [X]
**Completed:** [X] ([X]%)
**In Progress:** [X]
**Pending:** [X]

---

**Weekly Goals:**
1. Goal 1
2. Goal 2
3. Goal 3`
  }
]

export function getTemplateById(id: string): DocumentTemplate | undefined {
  return documentTemplates.find(template => template.id === id)
}

export function getTemplatesByCategory(category: string): DocumentTemplate[] {
  return documentTemplates.filter(template => template.category === category)
}

export function getAllCategories(): string[] {
  return Array.from(new Set(documentTemplates.map(template => template.category)))
}