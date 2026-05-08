import { useTranslation } from "react-i18next";
export default function SearchBar() {
const { t } = useTranslation();
return (

<div className="flex justify-center mt-10">

<input
type="text"
placeholder="Search lost or found items..."
className="w-1/2 px-4 py-3 rounded-l-lg border"
/>

<button className="bg-blue-500 text-white px-6 rounded-r-lg">
Search
</button>

</div>

)
}