# ErrorBanner Component
A customizable React component for displaying temporary error or notification banners. Supports automatic fade-in/out, accessibility features, and easy integration into any project.

> _Note: This project’s tests and some documentation were generated and refined with the help of GitHub Copilot, an AI programming assistant. This ensures clarity, completeness, and modern best practices throughout the codebase._

<img alt="license" src="https://img.shields.io/github/license/nurjakulkuri/error-banner">

## Features
- Fade-in and fade-out animation
- Accessibility support (`role="alert"`)
- Customizable title and message
- CSS Modules for scoped styling
- Mouse hover keeps banner visible
- Easy to test and extend

## Technologies Used
- React
- TypeScript
- CSS Modules
- Jest & React Testing Library
- Vite (for development)
- GitHub Copilot (AI-assisted code and documentation generation)

## Installation
Clone the repository or copy the component files into your project:

```sh
git clone https://github.com/nurjakulkuri/error-banner.git
```

## Usage
Import and use the component in your React app:

```tsx
import ErrorBanner from 'error-banner';
// or, if using named exports:
// import { ErrorBanner } from 'error-banner';

function App() {
  const [showError, setShowError] = useState(false);

  return (
    <div>
      <button onClick={() => setShowError(true)}>Show Error</button>
      <ErrorBanner
        active={showError}
        title="Error"
        message="Something went wrong!"
      />
    </div>
  );
}
```
> No build step is required for consumers. Just import and use the component.

## Props
| Name    | Type     | Description                       |
| ------- | -------- | --------------------------------- |
| active  | boolean  | Show/hide the banner. Uses React's `useEffect` to manage visibility. |
| title   | string   | Optional error title               |
| message | string   | Error message to display           |

## Styling
Styles are provided via CSS Modules (`ErrorBanner.module.css`). You can customize the look by editing this file.

```css
// ErrorBanner.module.css
.customBanner {
  background-color: #ffdddd;
  color: #a00;
}
```

## Testing
Unit tests are provided using Jest and React Testing Library. Run tests with:

```sh
npm test
```

## Available Commands
- `npm run dev` – Start development server (for local testing)
- `npm run test` – Run tests
- `npm run lint` – Run linter

## Project Structure
```
error-banner/
├── src/
│   └── ErrorBanner/
│       ├── ErrorBanner.tsx
│       ├── ErrorBanner.module.css
│       └── ErrorBanner.test.tsx
├── package.json
├── README.md
├── LICENSE
├── .gitignore
├── .npmignore
└── ...
```

## Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/nurjakulkuri/error-banner/issues) or submit a pull request.

## License
This project is licensed under the GPL. See the LICENSE file for details.

## Author / Contact
Copyright (c) 2025 Tuomas Hyötyniemi  
GitHub: [nurjakulkuri](https://github.com/nurjakulkuri)

## Changelog
### 1.0.0
- Initial release: ErrorBanner component with fade-in/out, accessibility, and CSS Modules support.
