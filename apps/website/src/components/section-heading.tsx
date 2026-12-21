type SectionHeadingProps = {
  index?: string;
  kicker: string;
  title: string;
  lede?: string;
};

export function SectionHeading({ index, kicker, title, lede }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <p className="kicker">
        {index ? <span className="kicker-index">{index}</span> : null}
        <span className="kicker-line" />
        {kicker}
      </p>
      <h2>{title}</h2>
      {lede ? <p className="section-lede">{lede}</p> : null}
    </header>
  );
}
