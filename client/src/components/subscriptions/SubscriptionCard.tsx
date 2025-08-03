import { unsubscribe } from "../../services/api";

const SubscriptionCard = ({ subscription }: { subscription: any }) => {
  const handleUnsubscribe = async () => {
    try {
      const response = await unsubscribe(subscription._id);
      if (response.status === 200) {
        alert("Unsubscribed successfully");
        // Optionally, you can trigger a re-fetch of subscriptions here
      } else {
        alert("Failed to unsubscribe");
      }
    } catch (error) {
      console.error("Error unsubscribing:", error);
      alert("Failed to unsubscribe");
    }
  };
  return (
    <div className="subscription-card">
      <h3>{subscription.name}</h3>
      <p>Price: ${subscription.price}</p>
      <p>Status: {subscription.status}</p>
      <button onClick={handleUnsubscribe} className="btn btn-primary">
        Unsubscribe
      </button>
    </div>
  );
};

export default SubscriptionCard;
