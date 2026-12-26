import type { HNCommentTree } from "../api/hackerNews";

type CommentItemProps = {
    comment: HNCommentTree;
};

export function CommentItem({ comment }: CommentItemProps) {
    return (
        <div style={{ marginLeft: '20px', marginTop: '12px' }}>
            <div>
                <strong>{comment.by ?? 'Unknown'}</strong>
                {' · '}
                <small>ID: {comment.id}</small>
            </div>

            <div>
                {comment.dead ? '[dead]' : comment.text}
            </div>

            {comment.replies.map(reply => (
                <CommentItem
                    key={reply.id}
                    comment={reply}
                />
            ))}
        </div>
    );
}