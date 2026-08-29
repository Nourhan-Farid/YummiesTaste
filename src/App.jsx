import './App.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import Layout from './MainComponents/Layout/Layout';
import Home from './MainComponents/Home/Home';
import Categories from './MainComponents/Categories/Categories';
import CategoriesDetails from './MainComponents/CategoriesDetails/CategoriesDetails';
import MealsDetails from './MainComponents/MealsDetails/MealsDetails';
import Origin from './MainComponents/Origin/Origin';
import OriginDetails from './MainComponents/OriginDetails/OriginDetails';
import Ingredients from './MainComponents/Ingredients/Ingredients';
import IngredientsDetails from './MainComponents/IngredientsDetails/IngredientsDetails';
import NotFound from './MainComponents/NotFound/NotFound';
import SearchBar from './MainComponents/Search/Search';
import FavoritesList from './MainComponents/FavoritesList/FavoritesList';
import { FavoritesProvider } from './Context/FavoritesListContext';


let query = new QueryClient();

function App() {
  let router = createBrowserRouter([{
    path: '', element: <Layout />, children: [
      { index: true, element: <Home /> },
      { path: 'categories', element: <Categories /> },
      { path: 'ingredients', element: <Ingredients /> },
      { path: 'originLocation', element: <Origin /> },
      { path: 'search', element: <SearchBar /> },
      { path: 'categoriesDetails/:categoryName', element: <CategoriesDetails /> },
      { path: 'originDetails/:countryName', element: <OriginDetails /> },
      { path: 'mealsDetails/:id', element: <MealsDetails /> },
      { path: 'ingredientsDetails/:ingredientName', element: <IngredientsDetails /> },
      { path: 'favoritesList', element: <FavoritesList /> },
      { path: '*', element: <NotFound /> },
    ]
  }])

  return (
    <QueryClientProvider client={query}>
      <FavoritesProvider>
        <RouterProvider router={router}></RouterProvider>
        <ReactQueryDevtools />
      </FavoritesProvider>
    </QueryClientProvider>
  )
}

export default App
