import {ItemCard} from './components/ItemCard'
import {MaxItemCard} from './components/MaxItemCard'
import {NewStoriesCard} from './components/NewStoriesCard'
import {TopStoriesCard} from './components/TopStoriesCard'
import {TopStoriesDetailsCard} from "./components/TopStoriesDetailsCard.tsx";
import {TopStoriesCommentsCard} from "./components/TopStoriesCommentsCard.tsx";
import {UserCard} from './components/UserCard'
import './App.css'



function App() {
    return (
        <main className="page">
            <TopStoriesCard/>
            <TopStoriesDetailsCard/>
            <NewStoriesCard/>
            <ItemCard/>
            <UserCard/>
            <MaxItemCard/>
        </main>
    )
}

export default App
