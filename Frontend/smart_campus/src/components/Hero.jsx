import { useTranslation } from "react-i18next";
export default function Hero() {
const { t } = useTranslation();
return (

<section className="text-center py-20 bg-gradient-to-r from-blue-500 to-purple-600 text-white">

<h1 className="text-5xl font-bold mb-6">
Lost Something on Campus?
</h1>

<p className="text-lg mb-6">
Report lost items or help others find their belongings.
</p>

<div className="flex justify-center gap-6">

<button className="bg-white text-black px-6 py-3 rounded-lg">
Report Item
</button>

<button className="border border-white px-6 py-3 rounded-lg">
Browse Items
</button>

</div>

</section>

)
}