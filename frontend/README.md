# GCC Online Compiler Frontend

A modern web interface for the HAC online compiler, built with Vite and Mantine UI.

## Features

- Online code editing and compilation
- Real-time compiler output
- GCC/G++ targets compatible with HAC servers (exact version provided by backend/ compiler service)
- Modern, responsive interface using Mantine UI components

## Tech Stack

- React + Vite
- Mantine UI
- TypeScript

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/YanivGabay/Online-HAC-Compiler.git
```

2. Install dependencies:
```bash
yarn install
```

3. Start the development server:
```bash
yarn dev
```

4. Build for production:
```bash
yarn build
```

## Development

This project uses:
- Vite for fast development and building
- Mantine UI components for the interface
- TypeScript for type safety
- Monaco Editor for the code editor

## Configuration
- The app uses `VITE_BACKEND_URL` if provided; otherwise it falls back to the current host on port `3001`.

## Support
Buy me pizza: `https://www.buymeacoffee.com/yanivga`

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request


