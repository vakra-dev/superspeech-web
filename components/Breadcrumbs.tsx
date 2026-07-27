import { BreadcrumbSchema } from "./JsonLd";

type BreadcrumbItem = {
  name: string;
  href: string;
};

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const allItems = [{ name: "Home", href: "/" }, ...items];

  return (
    <>
      <BreadcrumbSchema items={allItems} />
      <nav
        aria-label="Breadcrumb"
        style={{
          fontFamily: "var(--mono)",
          fontSize: 11.5,
          color: "var(--text-faint)",
          letterSpacing: 0.4,
          marginBottom: 24,
        }}
      >
        {allItems.map((item, i) => (
          <span key={item.href}>
            {i > 0 && (
              <span style={{ margin: "0 8px", opacity: 0.5 }}>/</span>
            )}
            {i === allItems.length - 1 ? (
              <span style={{ color: "var(--text-muted)" }}>{item.name}</span>
            ) : (
              <a
                href={item.href}
                style={{ color: "inherit", textDecoration: "none" }}
              >
                {item.name}
              </a>
            )}
          </span>
        ))}
      </nav>
    </>
  );
}
