import { useState } from 'react';

function App() {
    const [users, setUsers] = useState([])
    async function loadUsers() {
        let response = await fetch('https://jsonplaceholder.typicode.com/users');
        let data = await response.json();
        setUsers(data)
    }
    return (
        <div>
            <h1>Users</h1>
            <button onClick={loadUsers}>load</button>
            <ul>
                {users.map(user => <li>{user.name}</li>)}
            </ul>
        </div>
    )
}

export default App