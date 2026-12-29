import { useState } from 'react';
import './App.css'
function App() {
    const [users, setUsers] = useState([])
    const [search, setSearch] = useState('')
    async function loadUsers() {
        let response = await fetch('https://jsonplaceholder.typicode.com/users');
        let data = await response.json();
        setUsers(data)
    }
    return (
        <div>
            <h1>Users</h1>
            <button onClick={loadUsers}>load</button>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="earch..." />
            <ul>
                {users.filter(user => user.name.toLowerCase().includes(search.toLowerCase())).map(user => <li>{user.name}</li>)}
            </ul>
        </div>
    )
}

export default App