import type { HNCommentTree } from "../api/hackerNews";

type CommentItemProps = {
    comment: HNCommentTree;
};

export function CommentItem({ comment }: CommentItemProps) {
    return (
        <div>
            {comment.id}
            {comment.text}
        </div>
    );
}