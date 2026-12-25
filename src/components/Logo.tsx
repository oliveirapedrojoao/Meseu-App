export function Logo({ small = false }: { small?: boolean }) {
  return (
    <span className={`logo ${small ? "logo-small" : ""}`}>
      <span className="logo-text">
        Human<i aria-hidden> / </i><span className="sr-only"> </span>Code
      </span>
    </span>
  );
}
