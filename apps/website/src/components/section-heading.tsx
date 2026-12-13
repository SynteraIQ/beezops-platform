type SectionHeadingProps = {
  index: string;
  kicker: string;
  title: string;
  lede?: string;
};

export function SectionHeading({ index, kicker, title, lede }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <p className="kicker">
        <span className="kicker-index">{index}</span>
        <span className="kicker-line" />
        {kicker}
      </p>
      <h2>{title}</h2>
      {lede ? <p className="section-lede">{lede}</p> : null}
    </header>
  );
}
