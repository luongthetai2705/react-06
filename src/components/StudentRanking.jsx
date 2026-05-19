import React, { useContext, useState } from 'react'
import { StudentContext } from '../contexts/StudentContext'

export default function StudentRanking() {
    const { state, dispatch } = useContext(StudentContext)

    const { students, page } = state

    return (
        <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "8px" }}>
                {
                    students.map((item, index) => {
                        if ((page * 10 - 9) <= (index + 1) && (index + 1) <= (page * 10)) {
                            return <StudentItem
                                key={item.id}
                                name={item.name}
                                score={item.score}
                                userClass={item.class}
                                passed={item.passed}
                            />
                        }
                    }
                    )
                }
            </div>

            <div>
                <button onClick={() => dispatch({ type: "pagination", payload: 1 })}>1</button>
                <button onClick={() => dispatch({ type: "pagination", payload: 2 })}>2</button>
                <button onClick={() => dispatch({ type: "pagination", payload: 3 })}>3</button>
                <button onClick={() => dispatch({ type: "pagination", payload: 4 })}>4</button>
            </div>
        </>
    )
}

const StudentItem = React.memo(({ name, score, userClass, passed }) => {
    return (
        <div style={{ border: "1px solid gray" }}>
            <h4>{name}</h4>
            <p>Score: {score}</p>
            <p>Class: {userClass}</p>
            <p>Passed: {passed ? "true" : "false"}</p>
        </div>
    )
})
