import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import SubscriptionList from "../components/subscriptions/SubscriptionList";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  return (
    <div>
      <h1>Welcome, {user?.name}</h1>
      <SubscriptionList email={user?.email} />
    </div>
  );
};
export default Dashboard;
