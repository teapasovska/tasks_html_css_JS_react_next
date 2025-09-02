# Starter Next.js Project

## How to Run This Project

1. **Install dependencies**

   Open a terminal in the `starter` folder and run:

   ```sh
   npm install
   ```

2. **Start the mock API server**

   If you don't have json-server installed globally, run:

   ```sh
   sudo npm install -g json-server
   ```

   Then start the server:

   ```sh
   json-server --watch db.json --port 5001
   ```

   This will provide endpoints like:

   - http://localhost:5001/banner_content
   - http://localhost:5001/about_page
   - http://localhost:5001/products
   - http://localhost:5001/blogs

3. **Start the Next.js development server**

   In a new terminal (still in the `starter` folder), run:

   ```sh
   npm run dev
   ```

   The app will be available at:
   http://localhost:3000

## Troubleshooting

- If you get `fetch failed` errors, make sure json-server is running on port 5001.
- If you get permission errors installing json-server, use `sudo` .
- For outdated package warnings, you can run:
  ```sh
  npm audit fix
  ```
  or
  ```sh
  npm audit fix --force
  ```

## Useful Links

- [Next.js Documentation](https://nextjs.org/docs)
- [json-server Documentation](https://github.com/typicode/json-server)
