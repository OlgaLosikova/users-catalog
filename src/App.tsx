
import './App.css'
import { SearchProvider, UsersCatalog } from '../components/index';

function App() {
  return (
    <SearchProvider>
      <h1>User Catalog</h1>
      <UsersCatalog />
    </SearchProvider>

  )
}

export default App
