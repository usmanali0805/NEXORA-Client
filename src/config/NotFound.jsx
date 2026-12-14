export function NotFound() {
  return (
    <div className="not-found">
      <span className="eyebrow">A LITTLE OFF COURSE</span>
      <div className="not-found-art">
        <span>4</span>
        <i>✳</i>
        <span>4</span>
      </div>
      <h1>
        This isn't the space
        <br />
        <em>you're looking for.</em>
      </h1>
      <p>The page may have moved, or the link might be out of date.</p>
      <Button to="/dashboard" variant="dark">
        Back to your workspace <ArrowRight size={16} />
      </Button>
    </div>
  );
}