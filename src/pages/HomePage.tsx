import { Container } from "../component/Container"

export function HomePage(){
    return(
         <main>
    <section className="py-10">
      <Container>
        <p className="text-sm font-semibold text-red-600">Sunu marché</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Le goût du local , livré chez vous.
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Découvrez les meilleurs produits locaux livrés directement chez vous.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#" 
          className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-slate-700 font-semibold">
            Voir les products
          </a>
           <a href="#" 
          className="inline-flex items-center border border-slate-900 rounded-md bg-white px-4 py-2 text-slate-900 hover:bg-slate-100 font-semibold">
            Whatsapp
          </a>

        </div>
      </Container>
    </section>

    </main>
    )
}