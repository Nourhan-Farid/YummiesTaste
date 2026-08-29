import { FaHeart } from "react-icons/fa";
import { useFavorites } from "../../Context/FavoritesListContext";


export default function HeartToggle({ productId }) {
    const { favorites, toggleFavorite } = useFavorites();
    const isFavorite = favorites.includes(productId);


    return (
        <>
            <button
                onClick={() => toggleFavorite(productId)}
                className="p-2 transition-colors duration-300"
                aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
                <FaHeart
                    className={`w-6 h-6 transition-colors duration-300 hover:text-red-500 cursor-pointer ${isFavorite ? "text-red-500" : "text-gray-400"
                        }`}
                />
            </button>
        </>
    )
}
