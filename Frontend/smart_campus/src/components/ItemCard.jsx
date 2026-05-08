import { useTranslation } from "react-i18next";
export default function ItemCard({title,location,image}){
const { t } = useTranslation();
return(

<div className="bg-white dark:bg-slate-800 shadow rounded-xl p-4">

<img
src={image}
alt={title}
className="h-40 w-full object-cover rounded"
/>

<h3 className="text-lg font-semibold mt-3">{title}</h3>

<p className="text-sm text-gray-500">{location}</p>

<button className="mt-3 bg-blue-500 text-white px-4 py-2 rounded">
View
</button>
<button onClick={() => claimItem(item.id)}>
Claim
</button>
</div>

)

}