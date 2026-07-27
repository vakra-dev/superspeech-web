type ComparisonTableProps = {
  headers: [string, string, string];
  rows: [string, string, string][];
};

export default function ComparisonTable({
  headers,
  rows,
}: ComparisonTableProps) {
  return (
    <div style={{ overflowX: "auto", margin: "32px 0" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: 14.5,
          lineHeight: 1.5,
        }}
      >
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th
                key={i}
                style={{
                  textAlign: "left",
                  padding: "12px 16px",
                  borderBottom: "2px solid var(--border-strong)",
                  fontWeight: 600,
                  fontSize: 13,
                  color: "var(--text)",
                  whiteSpace: "nowrap",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  style={{
                    padding: "10px 16px",
                    borderBottom: "1px solid var(--border)",
                    color: j === 0 ? "var(--text)" : "var(--text-muted)",
                    fontWeight: j === 0 ? 500 : 400,
                  }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
