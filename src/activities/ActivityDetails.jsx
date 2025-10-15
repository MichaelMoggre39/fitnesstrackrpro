import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getActivity, deleteActivity } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

/** A page that displays details about a single activity */
export default function ActivityDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteError, setDeleteError] = useState(null);

  useEffect(() => {
    const fetchActivity = async () => {
      try {
        setLoading(true);
        const activityData = await getActivity(id);
        setActivity(activityData);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchActivity();
  }, [id]);

  const tryDelete = async () => {
    setDeleteError(null);

    try {
      await deleteActivity(token, activity.id);
      // Redirect back to activities list after successful deletion
      navigate("/activities");
    } catch (e) {
      setDeleteError(e.message);
    }
  };

  if (loading) return <p>Loading activity...</p>;
  if (error) return <p role="alert">Error: {error}</p>;
  if (!activity) return <p>Activity not found</p>;

  return (
    <div>
      <h1>{activity.name}</h1>
      <p><strong>Description:</strong> {activity.description}</p>
      <p><strong>Creator:</strong> {activity.creator}</p>
      
      {token && (
        <div>
          <button onClick={tryDelete}>Delete Activity</button>
          {deleteError && <p role="alert">{deleteError}</p>}
        </div>
      )}
    </div>
  );
}