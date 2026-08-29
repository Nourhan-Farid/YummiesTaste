import { createContext, useContext, useEffect, useState } from "react";
import Swal from "sweetalert2";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useState(() => {
        const saved = JSON.parse(localStorage.getItem("wishlist")) || [];
        return saved
    })

    useEffect(() => {
        localStorage.setItem("wishlist", JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (idMeal) => {
        setFavorites((prev) => {
            if (prev.includes(idMeal)) {
                Swal.mixin({
                    toast: true,
                    position: "bottom-end",
                    showConfirmButton: false,
                    timer: 3000,
                    timerProgressBar: true,
                }).fire({
                    icon: "error",
                    title: "Meal removed from favorites.",
                });

                return prev.filter((id) => id !== idMeal);
            } else {
                Swal.mixin({
                    toast: true,
                    position: "bottom-end",
                    showConfirmButton: false,
                    timer: 3000,
                    timerProgressBar: true,
                }).fire({
                    icon: "success",
                    title: "Meal added to favorites.",
                });
                return [...prev, idMeal];
            }
        });
    };

    return (
        <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
}

// Hook for easy access
export const useFavorites = () => useContext(FavoritesContext);