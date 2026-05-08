import { useTranslation } from "react-i18next";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { t } = useTranslation();

const { darkMode, setDarkMode } = useContext(ThemeContext);

return (

<nav className="flex justify-between items-center px-8 py-4 bg-white dark:bg-slate-900 dark:text-white shadow">

<h1 className="text-xl font-bold text-blue-500">
Campus Lost & Found
</h1>

<div className="flex items-center gap-6">

<Link to="/" className="hover:text-blue-500">
{t("Home")}
</Link>

<Link
to="/login"
className="bg-blue-500 text-white px-4 py-2 rounded"
>
{t("Login")}
</Link>

<Link
to="/register"
className="border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-500 hover:text-white"
>
{t("Register")}
</Link>

<button
onClick={() => setDarkMode(!darkMode)}
className="bg-gray-800 text-white px-4 py-2 rounded dark:bg-gray-200 dark:text-black"
>
{darkMode ? "Light Mode" : "Dark Mode"}
</button>

</div>

</nav>

);
}