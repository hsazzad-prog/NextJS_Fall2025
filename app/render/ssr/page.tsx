import axios from 'axios'

interface UserData {
  [key: string]: any
}

interface ListItem {
  id: string | number
  name: string
  uname: string
}


export default async function SSRPage() {
  let data: ListItem[] = []
  let hasError = false
  
  try {
    data = await getData()
  } catch (error) {
    hasError = true
  }

  if (hasError) {
    return (
      <div>
        <h1>SSR Page Example with Axios</h1>
        <p>Error fetching data</p>
      </div>
    )
  }

  return (
    <div>
      <h1>SSR Page Example with Axios</h1>
      <h2>This is an SSR request!</h2>
      {data.length > 0 ? (
        <ul>
          {data.map(item => (
            <li key={item.id}>
              <p>Name: {item.name}</p>
              <p>Email: {item.uname}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No data available</p>
      )}
    </div>
  )
}

async function getData(): Promise<ListItem[]> {
  try {
    const userData: UserData = {}
    const response = await axios.get<ListItem[]>('http://localhost:7000/admin/listall', userData)
    return response.data
  } catch (error) {
    throw new Error('Failed to fetch data')
  }
}
