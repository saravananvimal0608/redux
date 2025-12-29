import React from 'react'
import { useDispatch } from 'react-redux'
import { setUsers } from '../slice/UserSlice'
import { useNavigate } from 'react-router-dom'

const Data = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [data, setData] = React.useState({
        name: '',
        email: ''
    })

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handleAdd = (e) => {
        e.preventDefault()
        dispatch(setUsers(data))
        navigate('/')
    }

    return (
        <form onSubmit={handleAdd}>
            <label>name</label>
            <input type="text" value={data.name} name="name" onChange={handleChange} />
            <label>email</label>
            <input type="email" value={data.email} name="email" onChange={handleChange} />
            <button type="submit">Submit</button>
        </form>
    )
}

export default Data