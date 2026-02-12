import UserCard from './UserCard';

function UserCardsList({ users }) {
  return (
    <div className="space-y-4">
      {users.map((user, index) => (
        <UserCard key={index} user={user} />
      ))}
    </div>
  );
}

export default UserCardsList;
