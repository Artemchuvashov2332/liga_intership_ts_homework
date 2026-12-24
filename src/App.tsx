import {
  fetchAskStories,
  fetchBestStories,
  fetchItem,
  fetchItemTree,
  fetchJobStories,
  fetchMaxItem,
  fetchNewStories,
  fetchShowStories,
  fetchTopStories,
  fetchTopStory,
  fetchUser,
  type HNItem,
} from "./api/hackerNews";
import { EndpointCard } from "./components/EndpointCard";
import "./App.css";

const fetchSampleItem = () => fetchItem(8863);
const fetchSampleUser = () => fetchUser("dhouston");
const fetchSampleItemTree = () => fetchItemTree(8863, 1);
const getTopStoryEndpoint = (item: HNItem | null | undefined) =>
  item ? `/item/${item.id}.json` : "/topstories.json";

function App() {
  return (
    <main className="page">
      <EndpointCard
        title="Top Stories by Hacker News"
        endpoint="/topstories.json"
        fetcher={fetchTopStories}
      />
      <EndpointCard
        title="New Stories"
        endpoint="/newstories.json"
        fetcher={fetchNewStories}
      />
      <EndpointCard
        title="Best Stories"
        endpoint="/beststories.json"
        fetcher={fetchBestStories}
      />
      <EndpointCard
        title="Ask Stories"
        endpoint="/askstories.json"
        fetcher={fetchAskStories}
      />
      <EndpointCard
        title="Show Stories"
        endpoint="/showstories.json"
        fetcher={fetchShowStories}
      />
      <EndpointCard
        title="Job Stories"
        endpoint="/jobstories.json"
        fetcher={fetchJobStories}
      />
      <EndpointCard
        title="Sample Item"
        endpoint="/item/8863.json"
        fetcher={fetchSampleItem}
      />
      <EndpointCard
        title="Sample User"
        endpoint="/user/dhouston.json"
        fetcher={fetchSampleUser}
      />
      <EndpointCard
        title="Max Item"
        endpoint="/maxitem.json"
        fetcher={fetchMaxItem}
      />
      <EndpointCard
        title="Top Item"
        endpoint={getTopStoryEndpoint}
        fetcher={fetchTopStory}
      />
      <EndpointCard
        title="Comments for Item 8863"
        endpoint="/item/8863.json"
        fetcher={fetchSampleItemTree}
      />
    </main>
  );
}

export default App;
