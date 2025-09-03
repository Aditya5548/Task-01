import { useState } from "react"
import useSWR from "swr"
const fetcher = (url: string) => fetch(url).then(res => res.json())
const posts = () => {
  const [likes,setLikes] = useState(20)
  const [dislikes,setDislikes] = useState(10)
  const [comments,setComments] = useState(1)

  const { data, error, isLoading } = useSWR('https://jsonplaceholder.typicode.com/posts', fetcher)
  if (error) return <div className="posts-details">Failed to Reload</div>
  if (isLoading) return <div className="posts-details"><h1>Loading...</h1></div>
  return (
    <div>
      <div className="posts-details"><h1>All Posts: </h1></div>

      <div className="post-body">
        {data.map((post: any) =>
          <section className="post-data">
            <div key={post.id}>
              <div className="flex flex-row justify-between padding">
                <div className="flex gap-5 items-center"><i className="fa-solid fa-user"></i> <p>Name • 1hr ago</p></div>
                <div><button className="button">Follow + </button> <span>•••</span> </div>
              </div>
              <h1><b>Post id: </b>{post.id}</h1>
              <h2><b>Title: </b>{post.title}</h2>
              <p><b>Body: </b>{post.body}</p>
              <div className="flex gap-10 padding">
                <p><i className="fa-solid fa-thumbs-up" onClick={()=>{setLikes(likes+1)}}></i> {likes} </p>
                <p><i className="fa-solid fa-thumbs-down" onClick={()=>{setDislikes(dislikes+1)}}></i> {dislikes}</p>
                <p><i className="fa-regular fa-comment"> </i> {comments}</p>
                <p><i className="fa-solid fa-share"></i></p>
                <p><i className="fa-regular fa-bookmark"></i></p>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export default posts
