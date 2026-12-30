import { jsxRenderer } from "hono/jsx-renderer";

export const layout = jsxRenderer(({ children }) => {
  return (
    <html>
      <head>
        <script src="https://unpkg.com/@tailwindcss/browser@^4.0.0"></script>
      </head>
      <body>
        <div>{children}</div>
      </body>
    </html>
  );
});
