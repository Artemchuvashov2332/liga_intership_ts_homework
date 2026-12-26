import type {HNCommentTree} from "../api/hackerNews.ts";
import {CommentItem} from "./CommentItem.tsx";


type TopStoriesCommentsCardProps = {
    comments: HNCommentTree[];
};

export function TopStoriesCommentsCard({ comments }: TopStoriesCommentsCardProps) {
    return (
        <section>
            <h2>Comments</h2>
            {comments.map(comment => (
                <CommentItem
                    key={comment.id}
                    comment={comment}
                />
            ))}
        </section>
    );
}