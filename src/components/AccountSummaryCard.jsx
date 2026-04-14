function AccountRow({ emoji, title, amount, buttonText, percent }) {
  return (
    <div className="account-row">
      <div className="account-left">
        <div className="account-icon">{emoji}</div>
        <div>
          <div className="account-title">{title}</div>
          <div className="account-amount">
            {amount}
            {percent && <span className="percent">{percent}</span>}
          </div>
        </div>
      </div>

      {buttonText && <button className="send-btn">{buttonText}</button>}
    </div>
  );
}

function AccountSummaryCard() {
  return (
    <div className="card">
      <AccountRow
        emoji="💙"
        title="토스뱅크 통장"
        amount="150,009원"
        buttonText="송금"
      />
      <AccountRow
        emoji="💰"
        title="달러라라2030통장"
        amount="73,820원"
        buttonText="송금"
      />
      <AccountRow
        emoji="📈"
        title="투자 모아보기 · 8개"
        amount="90,000,000원"
        percent="+12.5%"
      />

      <div className="divider"></div>
      <div className="card-footer-link">내 계좌 · 대출 · 증권 · 포인트 보기 ›</div>
    </div>
  );
}

export default AccountSummaryCard;