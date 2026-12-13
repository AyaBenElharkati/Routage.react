import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function User() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((response) => response.json())
      .then((data) => setUser(data))
      .catch((error) => console.log(error));
  }, [id]);

  return (
    <div>
      <h1>Profil de l'utilisateur</h1>

      {user ? (
        <div>
          <p>ID : {user.id}</p>
          <p>Nom : {user.name}</p>
          <p>Email : {user.email}</p>
        </div>
      ) : (
        <p>Chargement...</p>
      )}
    </div>
  );
}

export default User;