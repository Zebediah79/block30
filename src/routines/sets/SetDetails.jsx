import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import { deleteSets } from "../../api/sets";

export default function SetDetails({ sets }) {
  const [error, setError] = useState(null);
  const { token } = useAuth();

  const tryDeleteSet = async () => {
    setError(null);

    try {
      await deleteSets(token, sets.id);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <ul>
      {sets.map((set) => (
        <SetListItem
          key={set.id}
          set={set}
          error={error}
          tryDeleteSet={tryDeleteSet}
        />
      ))}
    </ul>
  );
}

function SetListItem({ set, error, tryDeleteSet }) {
  const { token } = useAuth();
  return (
    <li>
      <p>{set.name}</p>
      <p>{set.description}</p>
      {token && <button onClick={tryDeleteSet}>Delete Set</button>}
      {error && <p role="alert">Not authorized to delete set.</p>}
    </li>
  );
}
