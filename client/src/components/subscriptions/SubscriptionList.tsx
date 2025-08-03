import { useEffect, useState } from "react";

const SubscriptionList = ({ email }: { email: string }) => {
  const [subscriptions, setSubscriptions] = useState<any[]>([]);

  useEffect(() => {
    const fetchSubscriptions = async () => {
      const response = await fetch(`/api/subscriptions?email=${email}`);
      const data = await response.json();
      setSubscriptions(data);
    };

    fetchSubscriptions();
  }, [email]);

  return (
    <div>
      <h2>Your Subscriptions</h2>
      <ul>
        {subscriptions.map((sub) => (
          <li key={sub.id}>{sub.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default SubscriptionList;
