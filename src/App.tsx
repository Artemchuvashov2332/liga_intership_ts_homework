import { ItemCard } from './components/ItemCard'
import { MaxItemCard } from './components/MaxItemCard'
import { NewStoriesCard } from './components/NewStoriesCard'
import { TopStoriesCard } from './components/TopStoriesCard'
import { UserCard } from './components/UserCard'
import { BestStoriesCard } from './components/BestStories'
import { AskStoriesCard } from './components/AskStoriesCard'
import { ShowStoriesCard } from './components/ShowStoriesCard'
import { JobStoriesCard } from './components/JobStoriesCard'
import { TopStoriesIdCard } from './components/TopStoriesId'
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
      <AskStoriesCard />
      <ShowStoriesCard />
      <JobStoriesCard />
      <TopStoriesIdCard />
    </main>
  )
}

export default App
