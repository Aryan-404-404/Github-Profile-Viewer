export default function ProfileCard({ user }) {
  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto mt-2 p-6 bg-white shadow-lg rounded-2xl">
      
      {/* Top Section */}
      <div className="flex items-center gap-6">
        <img
          src={user.avatar_url}
          alt={user.name}
          className="w-28 h-28 rounded-full"
        />

        <div>
          <h2 className="text-2xl font-semibold">
            {user.name || "No Name"}
          </h2>
          <p className="text-gray-500">@{user.login}</p>

          {/* Stats */}
          <div className="flex gap-6 mt-4 text-sm font-medium">
            <div>
              <p>{user.followers}</p>
              <span className="text-gray-500">Followers</span>
            </div>
            <div>
              <p>{user.following}</p>
              <span className="text-gray-500">Following</span>
            </div>
            <div>
              <p>{user.public_repos}</p>
              <span className="text-gray-500">Repos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bio */}
      {user.bio && (
        <p className="mt-6 text-gray-700">
          {user.bio}
        </p>
      )}
      
    </div>
  );
}
