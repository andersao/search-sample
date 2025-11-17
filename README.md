# Search Sample Application

A simple autocomplete search application that connects to a local API and displays results similar to the provided prototypes.

## Features

- Real-time autocomplete search with debouncing
- Displays different result types (users, creations, categories)
- Mobile-first responsive design
- Loading states and error handling
- Highlighted search terms in results

## Setup

1. Install dependencies:
```bash
npm install
```

2. Make sure the API is running on `http://localhost:3001`

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:3000`

## API Configuration

The API endpoint and authentication token are configured in `src/api.js`. Update the `AUTH_TOKEN` constant if needed.

## Project Structure

```
src/
  ├── components/
  │   ├── SearchBar.jsx      # Search input component
  │   ├── SearchBar.css
  │   ├── SearchResults.jsx  # Results list component
  │   └── SearchResults.css
  ├── api.js                 # API integration
  ├── App.jsx                # Main application component
  ├── App.css
  ├── main.jsx               # Entry point
  └── index.css              # Global styles
```

