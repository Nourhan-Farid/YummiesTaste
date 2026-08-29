import { useEffect, useState } from "react";
import MealsDetails from "../MealsDetails/MealsDetails";
import FavoritesList from "../FavoritesList/FavoritesList";


export default function FavRecipes() {
    const [favorites, setFavorites] = useState([]);
    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("wishlist")) || [];
        if (saved.includes(productId)) {
            setIsFavorite(true);
        }
    }, [productId]);

    const handleToggle = () => {
        const saved = JSON.parse(localStorage.getItem("wishlist")) || [];
        const FavRecipesArr = [];
        if (isFavorite) {
            const updated = saved.filter((id) => id !== productId);
            localStorage.setItem("wishlist", JSON.stringify(updated));
            setFavorites(updated)
            FavRecipesArr.splice(productId);
            // removeProductFromWishList(productId);
            console.log(updated);
            console.log(productId);
            console.log(FavRecipesArr);
            console.log("Removed!");

        } else {
            const updated = [...saved, productId];
            localStorage.setItem("wishlist", JSON.stringify(updated));
            setFavorites(updated)
            FavRecipesArr.push(productId);
            // addProductToWishList(productId);
            console.log(updated);
            console.log(productId);
            console.log(FavRecipesArr);
            console.log("Added!");
        }
        setIsFavorite(!isFavorite);
    };

    return (
        <>
            <div className="p-6">
                <MealsDetails favorites={favorites} isFavorite={isFavorite} handleToggle={handleToggle} />
                <FavoritesList favorites={favorites} isFavorite={isFavorite} />
            </div>
        </>
    )
}
