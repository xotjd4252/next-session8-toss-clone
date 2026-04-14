function ConsumptionCard() {
  return (
    <div className="card">
      <div className="account-row">
        <div className="account-left">
          <div className="account-icon">💳</div>
          <div>
            <div className="account-title">이번 달 소비</div>
            <div className="account-amount">125,000원</div>
          </div>
        </div>
        <button className="info-btn">새 내역 1건</button>
      </div>

      <div className="divider"></div>

      <div className="account-row">
        <div className="account-left">
          <div className="account-icon">D-3</div>
          <div>
            <div className="account-title">3월 25일 낼 카드값</div>
            <div className="account-amount">921,000원</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConsumptionCard;