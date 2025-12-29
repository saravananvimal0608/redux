import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {deleteUser} from '../slice/UserSlice'
const User = () => {
    const users = useSelector((state) => state.userInfo.users)

    useEffect(() => {
        console.log("Users from redux:", users);
    }, [users])
    
    const dispatch = useDispatch()

    const handleDelete = (index) => {
        dispatch(deleteUser(index))
    }
    return (
        <div>
            <h2>Users:</h2>
            {users.map((user, index) => (
                <div key={index}>
                    <p>Name: {user.name}</p>
                    <p>Email: {user.email}</p>
                    <p onClick={() => handleDelete(index)}>delete</p>
                    <hr />
                </div>
            ))}
        </div>
    )
}

export default User