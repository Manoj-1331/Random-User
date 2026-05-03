const UserCard = ({ user, loading, error }) => {
  if (loading) {
    return (
      <div className="card">
        <p>Loading user...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <p>{error}</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="card">
        <p>Click button to load user</p>
      </div>
    );
  }

  return (
    <div className="card">
      <img src={user.image} alt="user" className="avatar" />

      <h2>{user.name}</h2>
      <p className="info">📧 {user.email}</p>
      <p className="info">📞 {user.phone}</p>
      <p className="info">🌍 {user.location}</p>
      <p className="info">🎂 Age: {user.age}</p>
    </div>
  );
};

export default UserCard;