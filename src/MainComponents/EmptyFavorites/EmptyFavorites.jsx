import { Link } from "react-router-dom";

export default function EmptyFavorites() {
    return (
        <>
            <div className="h-80 rounded-3xl mx-8 pt-32 bg-[#f1f1e6] dark:bg-[#001E29]">
                <div className="flex rounded-3xl bg-[#f1f1e6] dark:bg-[#001E29] justify-center items-center mx-auto py-5 flex-col max-w-6xl relative ">
                    <h1 className="text-center text-[#240253] dark:text-white text-5xl font-bold mb-10 font-['Lobster']">No Favorites Recipes Yet! </h1>
                    <h2 className="text-center text-[#240253] dark:text-white text-xl font-medium mb-14 font-['Montserrat']">Add recipes and see them here. </h2>

                    <Link to={"/"} className="font-['Montserrat'] text-left absolute bottom-2 left-4 pb-2 text-[#240253] dark:text-white flex justify-start items-center font-bold underline underline-offset-4 group hover:text-[#5c19ba] dark:hover:text-[#1668da]">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-5 me-1 group-hover:-translate-x-1 group-hover:duration-200">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                        </svg>
                        Keep Browsing
                    </Link>
                </div>
            </div>
        </>

    )
}

