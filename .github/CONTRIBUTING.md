# Contributing to PS-CRM

First off, thank you for considering contributing to Smart Public Service CRM (PS-CRM)! It's people like you that make PS-CRM such a great tool for improving public service delivery.

## 📋 Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to [team@ps-crm.dev](mailto:team@ps-crm.dev).

## 🤔 How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the [issue list](https://github.com/yourusername/smart-public-service-crm/issues) as you might find out that you don't need to create one. When you are creating a bug report, please provide the following information:

- **Use a clear and descriptive title**
- **Describe the exact steps which reproduce the problem**
- **Provide specific examples to demonstrate the steps**
- **Describe the behavior you observed after following the steps**
- **Explain which behavior you expected to see instead and why**
- **Include screenshots and animated GIFs if possible**
- **Include your environment details** (OS, Node version, npm version, browser)

### Requesting Features

Feature requests are tracked as [GitHub issues](https://github.com/yourusername/smart-public-service-crm/issues). When creating a feature request, please provide:

- **Use a clear and descriptive title**
- **Provide a step-by-step description of the suggested feature**
- **Provide specific examples to demonstrate the steps**
- **Describe the current behavior**
- **Explain the expected behavior**
- **Explain why this enhancement would be useful**

### Pull Requests

- Fill in the required template
- Follow the TypeScript/JavaScript styleguides
- End all files with a newline
- Avoid platform-dependent code

## 🛠️ Development Setup

### Prerequisites
- Node.js 18 or higher
- npm 10 or higher
- PostgreSQL 14 or higher
- Git

### Local Development

1. **Fork and clone the repository**
```bash
git clone https://github.com/yourusername/smart-public-service-crm.git
cd smart-public-service-crm
```

2. **Create a new branch**
```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-name
```

3. **Install dependencies**
```bash
npm install
```

4. **Set up environment variables**
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

5. **Start the development server**
```bash
npm run dev
```

6. **Run linter**
```bash
npm run lint
```

## 📐 Styleguides

### Git Commit Messages

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters or less
- Reference issues and pull requests liberally after the first line
- Consider starting the commit message with an applicable emoji:
  - 🎨 `:art:` when improving the format/structure of the code
  - 🐛 `:bug:` when fixing a bug
  - ✨ `:sparkles:` when introducing a new feature
  - 📝 `:memo:` when writing docs
  - 🚀 `:rocket:` when improving performance
  - ✅ `:white_check_mark:` when adding tests
  - 🔒 `:lock:` when dealing with security
  - ⬆️ `:arrow_up:` when upgrading dependencies
  - ⬇️ `:arrow_down:` when downgrading dependencies

### TypeScript Styleguide

- Use TypeScript for all new code
- Use 2 spaces for indentation
- Use semicolons at the end of statements
- Use `const` by default, `let` if needed, avoid `var`
- Use meaningful variable and function names
- Add JSDoc comments for complex functions

Example:
```typescript
/**
 * Categorizes a complaint using AI-powered NLP
 * @param complaint - The complaint text to categorize
 * @param language - The language of the complaint (default: 'en')
 * @returns Promise<ComplaintCategory> The predicted category
 */
async function categorizeComplaint(
  complaint: string,
  language: string = 'en'
): Promise<ComplaintCategory> {
  // Implementation
}
```

### React Component Styleguide

- Use functional components with hooks
- Use TypeScript interfaces for props
- Separate business logic from presentation
- Use meaningful component names

Example:
```typescript
interface ComplaintCardProps {
  complaint: Complaint;
  onStatusChange?: (id: string, status: string) => void;
}

export function ComplaintCard({
  complaint,
  onStatusChange
}: ComplaintCardProps) {
  // Implementation
}
```

### CSS/Tailwind Styleguide

- Use Tailwind CSS utility classes
- Organize classes logically
- Use custom CSS only when Tailwind utilities are insufficient
- Keep component styles scoped when possible

Example:
```tsx
<div className="flex items-center justify-between gap-4 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
  <div>
    <h3 className="text-lg font-semibold text-gray-900">Title</h3>
    <p className="text-sm text-gray-600">Description</p>
  </div>
</div>
```

## 📋 Pull Request Process

1. **Before submitting a PR:**
   - Ensure all tests pass
   - Run linter and fix any issues
   - Update documentation
   - Add/update tests for new features

2. **Create a descriptive PR title and description:**
   ```
   Title: Add real-time notification system for complaint updates
   
   Description:
   - Implements WebSocket connection for live notifications
   - Adds notification preferences in user settings
   - Integrates with existing email notification service
   - Closes #123
   ```

3. **Link related issues:** Use keywords like `Closes #123` or `Fixes #456`

4. **Ensure CI/CD passes:** Wait for automated tests to complete

5. **Address review feedback:** Respond to reviewer comments and make necessary changes

6. **Squash commits:** If requested, squash commits into logical units

7. **Get approval:** Wait for at least one maintainer approval

8. **Merge:** A maintainer will merge your PR when approved

## 🧪 Testing

We encourage adding tests for new features and bug fixes. Tests should:

- Cover happy paths and edge cases
- Have descriptive names
- Be isolated and independent
- Run quickly

**Test naming convention:**
```typescript
describe('ComplaintService', () => {
  describe('categorizeComplaint', () => {
    it('should categorize complaint as infrastructure for road issues', () => {
      // test
    });

    it('should throw error when complaint text is empty', () => {
      // test
    });
  });
});
```

## 📚 Documentation

When adding features or changing behavior:

1. Update the relevant markdown files in the `/docs` directory
2. Update README.md if necessary
3. Add JSDoc comments to functions and complex code
4. Include usage examples for new features

## 🔄 Syncing Your Fork

Keep your fork in sync with the upstream repository:

```bash
# Add upstream remote
git remote add upstream https://github.com/yourusername/smart-public-service-crm.git

# Fetch latest changes
git fetch upstream

# Rebase your branch
git rebase upstream/main

# Force push to your fork
git push origin your-branch-name --force
```

## 🚀 Release Process

Releases are handled by maintainers following semantic versioning (MAJOR.MINOR.PATCH):

- **MAJOR**: Incompatible API changes
- **MINOR**: New features, backwards compatible
- **PATCH**: Bug fixes, backwards compatible

Releases are tagged and documented in [CHANGELOG.md](CHANGELOG.md).

## 💬 Community

- Join our [discussions](https://github.com/yourusername/smart-public-service-crm/discussions)
- Follow [@ps_crm](https://twitter.com/ps_crm) on Twitter
- Join our Slack community (link in README)

## ❓ Questions?

Don't hesitate to reach out:
- Open an issue with the `question` label
- Email: [contribute@ps-crm.dev](mailto:contribute@ps-crm.dev)
- Check the [FAQ](docs/FAQ.md)

---

**Thank you for contributing to PS-CRM! Together, we're making public service delivery better for everyone.** 🙌
