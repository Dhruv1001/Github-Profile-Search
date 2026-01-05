const ProfileCard = ({ user }) => {
  return (
    <div className="card">
      <img src={user.avatar_url} alt="avatar" width="150" />
      <h2>{user.name}</h2>
      <p className="username">@{user.login}</p>
      <p className="bio">{user.bio}</p>

      <div className="stats">
        <p>👥 Followers: {user.followers}</p>
        <p>➡️ Following: {user.following}</p>
        <p>📦 Repos: {user.public_repos}</p>
      </div>

      <a href={user.html_url} target="_blank" rel="noreferrer">
        View Profile
      </a>
    </div>
  );
};

export default ProfileCard;
