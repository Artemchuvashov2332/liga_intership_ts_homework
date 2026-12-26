import {ItemCard} from './components/ItemCard'
import {MaxItemCard} from './components/MaxItemCard'
import {NewStoriesCard} from './components/NewStoriesCard'
import {TopStoriesCard} from './components/TopStoriesCard'
import {TopStoriesDetailsCard} from "./components/TopStoriesDetailsCard.tsx";
import {UserCard} from './components/UserCard'
import './App.css'
import {AsksStoriesCard} from "./components/AsksStoriesCard.tsx";
import {BestStoriesCard} from "./components/BestStoriesCard.tsx";
import {JobStoriesCard} from "./components/JobStoriesCard.tsx";
import {ShowStoriesCard} from "./components/ShowStoriesCard.tsx";



function App() {
    return (
        <main className="page">
            <TopStoriesCard/>
            <TopStoriesDetailsCard/>
            <NewStoriesCard/>
            <ItemCard/>
            <UserCard/>
            <MaxItemCard/>
            <AsksStoriesCard/>
            <BestStoriesCard/>
            <JobStoriesCard/>
            <ShowStoriesCard/>
        </main>
    )
}

export default App
