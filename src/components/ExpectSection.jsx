export default function ExpectSection() {
  const expectations = [
    { text: "WORKSHOPS", color: "var(--color-orange)" },
    { text: "HACKATHONS", color: "var(--color-yellow)", textColor: "var(--color-ink)" },
    { text: "KAGGLE NIGHTS", color: "var(--color-pink)" },
    { text: "GUEST TALKS", color: "var(--color-red)" },
    { text: "COMMUNITY", color: "var(--color-ink)" },
  ];

  return (
    <section id="expect" className="expect-section">
      {expectations.map((item, idx) => (
        <div 
          key={idx} 
          className="expect-bar"
          style={{ 
            backgroundColor: item.color,
            color: item.textColor || "var(--color-bg)"
          }}
        >
          <div className="container">
            <h2 className="expect-text">{item.text}</h2>
          </div>
        </div>
      ))}
    </section>
  );
}
