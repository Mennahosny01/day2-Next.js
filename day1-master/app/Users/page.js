export const revalidate = 30;

export default async function UsersPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    next: { revalidate: 30 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  const users = await res.json();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Users (ISR Enabled)</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
