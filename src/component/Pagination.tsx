type Props = {
    page : number
    totalPage : number
    onPrevious : () => void
    onNext : () => void
}
export function Pagination({page,totalPage,onPrevious,onNext}:Props){
    return(
        <div className="mt-6 flex items-center justify-between gap-3">
            <button
            type="button"
            onClick={onPrevious}
            disabled={page <= 1}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-semibold
            disabled:opacity-50"
            >
            Pécédent
            </button>
            <p className="text-sm text-slate-600">
                Page <span className="font-semibold">{page}</span>/ {totalPage}

            </p>
            <button
            type="button"
            onClick={onNext}
            disabled={page >= totalPage}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-semibold
            disabled:opacity-50">
                Suivant
            </button>
        </div>
    )
}