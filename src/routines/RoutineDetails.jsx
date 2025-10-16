import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useAuth } from "../auth/AuthContext";
import { deleteRoutine, getRoutine } from "../api/routines";
import SetDetails from "./sets/SetDetails";
import SetForm from "./sets/SetForm";

export default function RoutineDetails() {
  const { token } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  const [routine, setRoutine] = useState();
  const [error, setError] = useState(null);

  const syncRoutine = async () => {
    const data = await getRoutine(id);
    setRoutine(data);
  };

  useEffect(() => {
    syncRoutine();
  }, [id]);

  const tryDelete = async () => {
    setError(null);

    try {
      await deleteRoutine(token, routine.id);
      navigate("/routines");
    } catch (e) {
      setError(e.message);
    }
  };

  if (!routine) return <p>Loading...</p>;

  return (
    <div>
      <section>
        <h2>{routine.name}</h2>
        <h3>By {routine.creatorName}</h3>
        <p>{routine.goal}</p>
        {token && <button onClick={tryDelete}>Delete Routine</button>}
        {error && <p role="alert">{error}</p>}
      </section>
      <section>
        <SetDetails key={routine.sets.id} sets={routine.sets} />
        <SetForm routineId={routine.id} syncRoutine={syncRoutine} />
      </section>
    </div>
  );
}
