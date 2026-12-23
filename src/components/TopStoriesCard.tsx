import { useEffect, useState } from "react";
import { fetchTopStories } from "../api/hackerNews";
import { fetchItem } from "../api/hackerNews";
import { ApiCard } from "./ApiCard";

import type { HNItem } from "../api//hackerNews";

type CommentNode = {
  comment: HNItem;
  replies: CommentNode[];
};

async function loadCommentTree(id: number): Promise<CommentNode | null> {
  const comment = await fetchItem(id);

  if (comment === null) return null;

  const replyIds = comment.kids ?? [];
  const replyPromises = replyIds.map((replyId) => loadCommentTree(replyId));
  const nullableReplies = await Promise.all(replyPromises);
  const replies = nullableReplies.filter((reply) => reply !== null);

  return comment === null ? null : { comment, replies };
}

export function TopStoriesCard() {
  const [data, setData] = useState<number[]>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>();
  const [topStory, setTopStory] = useState<HNItem | null>();
  const [comments, setComments] = useState<CommentNode[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);

        const result = await fetchTopStories();

        if (result.length > 0) {
          const item = await fetchItem(result[0]);
          setTopStory(item);

          const commentIds = item?.kids ?? [];

          const commentPromises = commentIds.map((commentId) =>
            loadCommentTree(commentId)
          );
          const nullableComments = await Promise.all(commentPromises);
          const loadedComments = nullableComments.filter(
            (reply) => reply !== null
          );

          setComments(loadedComments);
        }

        setData(result);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, []);

  return (
    <ApiCard
      endpoint="/topstories.json"
      data={{ ids: data, topStory: topStory, comments: comments }}
      isLoading={isLoading}
      error={error}
    />
  );
}
