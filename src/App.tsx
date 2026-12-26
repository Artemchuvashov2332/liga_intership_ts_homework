import {HNStories} from './components/HNStories';
import {ItemCard} from './components/ItemCard'
import {MaxItemCard} from './components/MaxItemCard'
import {TopStoriesDetailsCard} from "./components/TopStoriesDetailsCard.tsx";
import {UserCard} from './components/UserCard'
import {
    fetchNewStories,
    fetchTopStories,
    fetchBestStories,
    fetchAskStories,
    fetchShowStories,
    fetchJobStories
} from './api/hackerNews';
import './App.css'


function App() {
    return (
        <main className="page">
            <HNStories
                endpoint="topstories.json"
                fetchFunction={fetchTopStories}
            />
            <TopStoriesDetailsCard/>
            <HNStories
                endpoint="newstories.json"
                fetchFunction={fetchNewStories}
            />

            <ItemCard/>
            <UserCard/>
            <MaxItemCard/>
            <HNStories
                endpoint="askstories.json"
                fetchFunction={fetchAskStories}
            />
            <HNStories
                endpoint="beststories.json"
                fetchFunction={fetchBestStories}
            />

            <HNStories
                endpoint="jobstories.json"
                fetchFunction={fetchJobStories}
            />
            <HNStories
                endpoint="showstories.json"
                fetchFunction={fetchShowStories}
            />
        </main>
    )
}

export default App
