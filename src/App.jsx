import "./App.css";
import TopBar from "./components/TopBar";
import SectionTitleCard from "./components/SectionTitleCard";
import AccountSummaryCard from "./components/AccountSummaryCard";
import ConsumptionCard from "./components/ConsumptionCard";
import CreditCard from "./components/CreditCard";
import BottomTab from "./components/BottomTab";

function App() {
  return (
    <div className="app-bg">
      <div className="phone">
        <TopBar />
        <div className="main-content">
          <SectionTitleCard title="토스뱅크" />
          <AccountSummaryCard />
          <ConsumptionCard />
          <CreditCard />
        </div>
        <BottomTab />
      </div>
    </div>
  );
}

export default App;