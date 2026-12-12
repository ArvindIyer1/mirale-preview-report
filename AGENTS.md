

This project is a standalone prototype for the Panasonic internship task:

**MirAIe PROFACTORY — Report Preview Before Download**

The goal is to demonstrate a report preview experience before downloading reports in PDF or XLSX format.

The prototype currently uses mock data because access to the existing MirAIe PROFACTORY application codebase has not been provided.

Do not claim that this prototype is integrated with the actual MirAIe PROFACTORY application.

## Technology Stack

- React 17.0.2
- React DOM 17.0.2
- JavaScript (JSX)
- Vite 5
- Material UI v5
- pdfmake
- @mui/x-internal-exceljs-fork
- file-saver
- notistack
- moment
- lodash
- axios

Use the dependencies already installed in package.json.

### Strict Constraints

- Do not upgrade React or React DOM.
- Do not migrate to React 18 or React 19.
- Do not use TypeScript.
- Do not add new dependencies without explicit approval.
- Do not introduce a backend or database.
- Do not use react-table.
- Do not use @mui/x-data-grid.
- Do not use styled-components.
- Do not create CSS modules for new code.

## React Guidelines

- Use functional components.
- Use React hooks where appropriate.
- Use React 17 compatible APIs.
- Use ReactDOM.render() in the application entry point.
- Do not use React 18-specific APIs such as createRoot().
- Keep components focused and reusable.
- Avoid unnecessary state and prop drilling.
- Do not overengineer the architecture.

## Material UI Guidelines

Use Material UI v5 components for the UI.

Use the following design palette:

- Primary: #2065D1
- Black: #111827
- Body text: #263445
- Muted text: #64748B
- Border: #E5EAF2
- Light blue background: #F3F7FD
- White: #FFFFFF

Typography:

Public Sans, Montserrat, sans-serif.

The UI should be minimal, clean, professional, and enterprise-oriented.

Avoid:
- Excessive gradients
- Unnecessary decorative icons
- Cluttered dashboards
- Excessive cards
- Unnecessary animations
- Inconsistent spacing

## Coding Standards

- Use single quotes.
- Use semicolons.
- Use two-space indentation.
- Use const and let appropriately.
- Component files should use PascalCase.
- Utility/helper files should use camelCase.
- Use clear and descriptive names.
- Avoid unnecessary abstraction.
- No console.log statements.
- No alert() calls.
- No commented-out code.
- Do not leave unused variables or imports.
- Handle errors appropriately.
- Use notistack for user-facing error notifications where applicable.

## Feature Requirements

The prototype should demonstrate:

1. Report export dialog.
2. Preview action.
3. HTML table report preview.
4. PDF preview.
5. XLSX download.
6. PDF download.
7. Download and Back actions.
8. Loading, empty, and error states.
9. Maximum preview limit of 500 rows.
10. Appropriate handling of multi-table reports.

The preview and downloaded file should use the same prepared report data.

Do not apply data transformations multiple times.

Reports excluded by the specification:
- Cumulative Energy Report.
- Operator Assignments.

For these reports, the Preview action should not be displayed.

The direct Save/Export functionality must remain available.

## Development Workflow

Before making changes:

1. Inspect the existing project structure.
2. Read package.json.
3. Understand the existing implementation.
4. Identify the files that need modification.

When implementing a feature:

1. Make focused changes.
2. Avoid unnecessary rewrites.
3. Keep React 17 compatibility.
4. Run npm run build.
5. Fix any build errors introduced by your changes.
6. Summarize the changes made.
7. Explain important implementation decisions when requested.

Do not implement multiple unrelated features in one task.

## Important Context

This is a standalone demonstration, not the actual production MirAIe PROFACTORY application.

Use mock report data until the existing application's data source and export implementation are provided.

Do not invent API endpoints, backend integrations, authentication systems, or production data contracts.
