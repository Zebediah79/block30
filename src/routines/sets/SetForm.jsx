import { useState, useEffect } from "react";
import { useAuth } from "../../auth/AuthContext";
import { createSets } from "../../api/sets";
import { getActivities, getActivity } from "../../api/activities";

export default function SetForm({ routineId, syncRoutine }) {
  const { token } = useAuth();
  const [error, setError] = useState(null);
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const syncActivities = async () => {
      const data = await getActivities();
      setActivities(data);
    };
    syncActivities();
  }, []);

  const tryCreateSet = async (formData) => {
    setError(null);

    const count = formData.get("count");
    const activityId = Number(formData.get("activity"));

    try {
      await createSets(token, { activityId, routineId, count });
      syncRoutine();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <h2>Add new sets</h2>
      <form action={tryCreateSet}>
        <label>
          Activity
          <select name="activity">
            {activities.map((activity) => (
              <option key={activity.id} value={activity.id}>
                {activity.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Count
          <input type="number" name="count" />
        </label>
        <button>Add Set</button>
      </form>
    </>
  );
}
