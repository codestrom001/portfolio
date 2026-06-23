function Profile({ image, title, bio }) {
  return (
    <div className="profile">
      <img src="/src/assets/p.png" alt="Profile" width="150" />
      <h2>{title}</h2>
      <p>{bio}</p>
    </div>
  );
}

export default Profile;