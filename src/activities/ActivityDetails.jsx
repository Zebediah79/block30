import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useAuth } from "../auth/AuthContext";
import { deleteActivity, getActivity } from "../api/activities";

export default function ActivityDetails() {
  const { token } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  const [activity, setActivity] = useState();
  const [error, setError] = useState(null);

  useEffect(() => {
    const syncActivity = async () => {
      const data = await getActivity(id);
      setActivity(data);
    };
    syncActivity();
  }, [id]);

  const tryDelete = async () => {
    setError(null);

    try {
      await deleteActivity(token, activity.id);
      navigate("/activities");
    } catch (e) {
      setError(e.message);
    }
  };

  if (!activity) return <p>Loading...</p>;

  return (
    <div className="details">
      <section>
        <h2>{activity.name}</h2>
        <h3>"By "{activity.creatorName}</h3>
        <p>{activity.description}</p>
        {token && <button onClick={tryDelete}>Delete</button>}
        {error && <p role="alert">{error}</p>}
      </section>
    </div>
  );
}
