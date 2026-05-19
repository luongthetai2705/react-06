import React from 'react'

// typescript

export default function User({ username, age, role, handleClick }) {
    // const { username, age, role } = props

    return (
        <div>
            <h2>{username}</h2>
            <p>{age}</p>
            <p>{role}</p>
            <button onClick={() => handleClick(username)}>Click</button>
        </div>
    )
}
