import Card from './ui/Card';

function UserCard({ user }) {
  return (
    <Card>
      <div className="space-y-1">
        <div><strong>שם:</strong> {user.name}</div>
        <div><strong>גיל:</strong> {user.age}</div>
        <div><strong>כתובת:</strong> {user.address}</div>
        <div><strong>תיאור:</strong> {user.description}</div>
      </div>
    </Card>
  );
}

export default UserCard;
