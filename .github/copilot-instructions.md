# Copilot Instructions for Static HTML Project

## Project Overview
This is a simple static HTML template project containing reusable HTML components for a web application. The project consists of three standalone HTML files that represent different sections of a web page: navigation, home page content, and footer.

## Project Structure

**Key Files:**
- `index.html` - Main home page template with meta tags and page structure
- `nav.html` - Navigation/navbar component with responsive meta viewport
- `footer.html` - Footer component with basic copyright/info content

**Architecture Pattern:**
Files follow a component-based approach where each HTML file is self-contained and complete with proper HTML5 structure (DOCTYPE, head, body). This design supports modular composition for full-page assembly or integration with server-side templating (e.g., includes, imports).

## Conventions & Patterns

### HTML File Structure
Each file consistently includes:
- HTML5 doctype declaration
- `lang="en"` attribute on `<html>` tag
- Charset UTF-8 meta tag
- Viewport meta tag for responsive design
- Descriptive `<title>` tag
- Body content with semantic structure

Example pattern from `nav.html`:
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Navbar</title>
</head>
<body>
  <!-- Component content here -->
</body>
</html>
```

### Content Conventions
- Descriptive comments in comments or inline (e.g., "This is home page content", "Hello from Footer!")
- Plain text content without CSS classes/styling (styling likely handled separately)
- No external dependencies or JavaScript in these templates

## Development Workflows

**File Editing:**
- Update component content directly in the respective HTML files
- Maintain consistent formatting and indentation
- Preserve the HTML5 structure header for each component

**Testing:**
- Open individual HTML files in a browser to preview component appearance
- Use `.git/` tracked history to verify recent changes (visible in `nav.html` comment updates)

## Cross-Component Integration
While files are currently standalone, they're designed for:
- Server-side template inclusion (e.g., PHP include, Node.js/EJS template)
- Client-side DOM injection
- Static site generators

When assembling a full page, maintain consistent meta viewport and charset definitions across all components.

## Common Tasks

**Adding Content to Components:**
1. Edit the respective HTML file (nav.html, index.html, or footer.html)
2. Modify content within the `<body>` tag while preserving HTML structure
3. Keep the document structure (DOCTYPE, head, html tags) intact

**Creating New Components:**
Follow the established pattern—create a new `.html` file with full HTML5 boilerplate and add component content in the body section.
