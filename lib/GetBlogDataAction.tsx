import { cache } from "react";

const GetAllPostData = cache(async function GetAllPostData() {
  try {
    const response = await fetch(
      "https://backend-tampa-motion.vercel.app/site/blog",
      {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(8000),
      },
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const payload = await response.json();
    const posts = payload?.data;

    if (
      !Array.isArray(posts) ||
      !posts.every(
        (post) =>
          typeof post?.slug === "string" &&
          typeof post.title === "string" &&
          (post.body == null || typeof post.body === "string"),
      )
    ) {
      throw new Error("Invalid blog feed");
    }

    return posts;
  } catch (error) {
    console.warn(
      "Tampa Motion blog feed unavailable:",
      error instanceof Error ? error.message : error,
    );
    return null;
  }
});

export default GetAllPostData;
