export default function QuoteCard({ quote }) {
  return (
    <section className="quote">
      <p>«{quote.quote}»</p>
      <footer className="muted">— {quote.author}</footer>
    </section>
  );
}
