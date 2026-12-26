import type {HNCommentTree} from "../api/hackerNews.ts";


type TopStoriesCommentsCardProps = {
    comments: HNCommentTree[];
};

export function TopStoriesCommentsCard({comments}: TopStoriesCommentsCardProps) {
    return (
        <section>
            <h2>Comments</h2>
            {comments.map((comment) =>
                (
                    <section key={comment.id}>
                        <div>
                            {comment.id}
                            {comment.text}
                        </div>
                        {comment.replies.map((reply) =>
                            (
                                <>
                                    <div>
                                        {reply.id}
                                        {reply.text}
                                    </div>
                                </>
                            )
                        )}
                    </section>
                ))}
        </section>
    )
}