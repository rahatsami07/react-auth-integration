import React, { use } from "react";
import { AuthContext } from "../../contexts/authContext";

const Profile = () => {
  const { user } = use(AuthContext);
  console.log(user);
  return (
    <div className="max-w-sm mx-auto">
      <h2 className="text-center">Your Profile </h2>
      <p>{user.email}</p>
    </div>
  );
};

export default Profile;
