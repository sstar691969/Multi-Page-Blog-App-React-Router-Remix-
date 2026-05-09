import {
  Links,Meta,Outlet,Scripts,ScrollRestoration,Link,
} from "react-router";

export default function App() {
  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
      </head>

      <body>
        <nav
          style={{
            padding: 20,
            display: "flex",
            gap: 20,
            background: "#eee",
          }}
        >
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
        </nav>

        <div style={{ padding: 20 }}>
          <Outlet />
        </div>

        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
