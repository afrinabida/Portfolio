export default function NotFound() {
  return (
    <main className="notfound wrap">
      <p className="kicker">404</p>
      <h1>Page not found.</h1>
      <p>The page you are looking for does not exist.</p>
      <a className="primary" href="/">Back to home <span aria-hidden="true">↗</span></a>
    </main>
  );
}
