import { ItemCard } from './components/ItemCard'
import { MaxItemCard } from './components/MaxItemCard'
import { AskStoriesCard } from './components/AskStoriesCard'
import { BestStoriesCard } from './components/BestStoriesCard'
import { NewStoriesCard } from './components/NewStoriesCard'
import { JobStoriesCard } from './components/JobStoriesCard'
import { ShowStoriesCard } from './components/ShowStoriesCard'
import { TopStoriesCard } from './components/TopStoriesCard'
import { UserCard } from './components/UserCard'
import './App.css'

function App() {
  return (
    <main className="page">
      <AskStoriesCard/>
      <BestStoriesCard/>
      <JobStoriesCard/>
      <ShowStoriesCard/>
      <TopStoriesCard />
      <NewStoriesCard />
      <ItemCard />
      <UserCard />
      <MaxItemCard />
    </main>
  )
}

export default App
