import { Container } from "../component/Container"
import { type Post } from "../Types/post"
import { useFetch } from "../hooks/usefetch"
import {  useMemo } from "react";
import { useState, type JSXElementConstructor, type Key, type ReactElement, type ReactNode, type ReactPortal } from "react"
import { Pagination } from "../component/Pagination";

export function BlogPage(){
const {data,loading,error} = useFetch<Post[]>(
    "https://jsonplaceholder.typicode.com/posts"
)

    const posts = data || []

const [query , setQuery] = useState<string>("")

const filteredPosts = useMemo(()=>{
   if(!query) return posts
   return posts.filter(
    (post)=>
    post.title.toLowerCase().includes(query.toLowerCase()) ||
    post.body.toLowerCase().includes(query.toLowerCase())
   )
       
},[posts,query])

 const pageSize = 10
const [page,setPage] = useState<number>(1)
const totalPage = Math.ceil((filteredPosts?.length || 0) / pageSize)

const paginatioPosts = useMemo(()=>{
    const start = (page - 1) * pageSize
    return filteredPosts.slice(start,start + pageSize)
},[filteredPosts,page])

    return(
        <main className="py-10">
            <Container>
            <div className="flex-wrap items-end justify-between gap-3">
                <h1 className=" text-3xl font-extrabold tracking-tight "> Blog</h1>
                    <p className="mt-4 text-slate-600 ">
                    Liste des articles (à Venir) .
                    </p>
            </div>

            <div className="w-full sm:w-80">
                <label className="text-sm font-semibold text-slate-700" htmlFor="q">
                    Rechercher
                    </label>
                    <input id="query"
                    className="mt-2 w-full rounded-md border border-slate-300
                    bg-white px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-slate-200"
                    value={query}
                    onChange={(e)=>setQuery(e.target.value)}
                    placeholder="ex:livraison, local ,produit..."
                    type="text" />
                    
            </div>

            {loading && <p className="mt-6">chargement...</p>}
            {error && <p className="text-red-500">Error{error}</p>}

            {!loading && !error &&(
                <>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {paginatioPosts.slice(0,10).map((post: { Id: Key | null | undefined; title: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; body: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined }) =>(
                        <p key={post.Id}  className="rouded-2xl border border-slate-200 p-2 shadow-sm hover:shadow">
                            <h2 className="text-lg font-semibold">{post.title}</h2>
                            <p className="mt-2 text-sm text-slate-600">{post.body}</p>

                        </p>
                    ))}
                </div>
                <Pagination page = {page} totalPage={totalPage} 
                onNext={()=>setPage(p=>Math.min(p + 1,totalPage))}
                onPrevious={()=>setPage(p=>Math.min(p - 1,totalPage))}
                />
                </>
            )}
            </Container>
        </main>
    )
}