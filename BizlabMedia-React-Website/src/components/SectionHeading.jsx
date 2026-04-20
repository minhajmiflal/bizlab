const SectionHeading = ({ eyebrow, title, description, align = 'left', compact = false }) => {
  return (
    <div
      className={[
        'section-heading',
        `section-heading--${align}`,
        compact ? 'section-heading--compact' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {eyebrow ? <span className="section-heading__eyebrow">{eyebrow}</span> : null}
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
};

export default SectionHeading;
