import { useParams } from "react-router-dom"
import { Container } from "../component/Container"
import { useFetch } from "../hooks/usefetch"
import { type Post } from "../Types/post"


export function PostPage(){

    const params = useParams<{id:string}>()
    const {data,error,loading} = useFetch<Post>(`https://jsonplaceholder.typicode.com/posts/${params.id}`)

    if(!params.id || Number.isNaN(Number(params.id))){
        return(
            <main className="py-10">
                <Container>
                    <h1 className="text-3xl font-extrabold tracking-tight">
                        Article non trouvé
                    </h1>
                </Container>
            </main>
        )
    }



    return(
         <main className="py-10">
                    <Container>
                      
                    {loading && <p className="mt-6">chargement...</p>}
                    {error && <p className="text-red-500">Error{error}</p>}
                    {!loading && !error && data ?(
                          <>
                        <h1 className=" text-3xl font-extrabold tracking-tight "> 
                            Article  #{data?.Id}
                            </h1>
                            <p className="mt-2 text-slate-600 ">
                           {data?.body}
                            </p>
                    </>        
                    ):null}
                  
                    </Container>
          </main>
    )
}