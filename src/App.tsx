import { ItemCard } from './components/ItemCard'
import { MaxItemCard } from './components/MaxItemCard'
import { NewStoriesCard } from './components/NewStoriesCard'
import { TopStoriesCard } from './components/TopStoriesCard'
import { UserCard } from './components/UserCard'
import { BestStoriesCard } from './components/BestStories'
import './App.css'

function App() {
  return (
    <main className="page">
      <TopStoriesCard />
      <NewStoriesCard />
      <ItemCard />
      <UserCard />
      <MaxItemCard />
      <BestStoriesCard />
    </main>
  )
}

export default App
