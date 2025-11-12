import "./App.css";

function App() {
  const users = [
    {
      id: 1,
      name: "Leanne Graham",
      username: "Bret",
      phone: "1-770-736-8031 x56442",
    },
    {
      id: 2,
      name: "Ervin Howell",
      username: "Antonette",
      phone: "010-692-6593 x09125",
    },
  ];
  return <>
    <div>
      {users.map((user) => (
        <h2 key={user.id}>{user.name}</h2>
      ))}
    </div>
  </>;
}

export default App;
