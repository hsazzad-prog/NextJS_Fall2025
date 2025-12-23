'use client'

import axios, { AxiosError } from 'axios'
import { useState, useEffect } from 'react'

interface UserData {
  [key: string]: any
}

interface ListItem {
  id: string | number
  name: string
  uname: string
  filename: string
}

export default function CSRPage() {
  const [data, setData] = useState<ListItem[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    const userData: UserData = {}

    async function fetchData() {
      try {
        const response = await axios.get<ListItem[]>('http://localhost:7000/admin/listall', userData)
        console.log(response)
        setData(response.data)
      } catch (err) {
        setError((err as AxiosError).message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div>
        <h1>CSR Page Example with Axios</h1>
        <p>Loading data...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div>
        <h1>CSR Page Example with Axios</h1>
        <p>Error: {error}</p>
      </div>
    )
  }

  return (
    <div>
      <h1>CSR Page Example with Axios</h1>
      <h2>This is a client-side request!</h2>
      {data.length > 0 ? (
        <ul>
          {data.map(item => (
            <li key={item.id}>
              <p>Name: {item.name}</p>
              <p>Email: {item.uname}</p>
              <img src={`http://localhost:7000/admin/getimage/${item.filename}`} alt="" width={100}/>
            </li>
          ))}
        </ul>
      ) : (
        <p>No data available</p>
      )}
    </div>
  )
}