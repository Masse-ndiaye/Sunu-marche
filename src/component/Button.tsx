import React from "react";


type Variant = 'primary' | 'secondary' | 'danger'

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    variant ?: Variant
}
export function Button ({variant = 'primary', className = '',...rest} : Props){

    const base = 'inline-flex items-center rounded-md px-4 py-2 font-semibold transition-duration-200'
    const variants : Record<Variant , string> = {
        primary :'bg-slate-900 text-white hover:bg-slate-300 text-black border border-slate-900',
        secondary:'bg-white text-slate-900 hover: bg-slate-100 border border-slate-900',
        danger :'bg-red-600 text-white hover:bg-red-500',
    }

   return(
        <a 
        className={`${base} ${variants[variant]} ${className} `} {... rest}>

        </a>
    )
} 