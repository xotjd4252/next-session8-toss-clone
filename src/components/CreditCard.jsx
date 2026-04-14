function CreditCard() {
  return (
    <div className="card">
      <div className="credit-header">
        <span>🌀 내 신용 점수</span>
        <span className="arrow">›</span>
      </div>

      <div className="divider"></div>

      <div className="quick-menu">
        <div>계좌개설</div>
        <div>카드발급</div>
        <div>대출받기</div>
      </div>
    </div>
  );
}

export default CreditCard;