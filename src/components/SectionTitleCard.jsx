function SectionTitleCard({ title }) {
  return (
    <div className="section-title-card">
      <span>{title}</span>
      <span className="arrow">›</span>
    </div>
  );
}

export default SectionTitleCard;