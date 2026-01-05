import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Profile() {
  const { setUser } = useContext(UserContext);

  return (
    <button onClick={() => setUser("Rahul")}>
      Change User
    </button>
  );
}

export default Profile;
