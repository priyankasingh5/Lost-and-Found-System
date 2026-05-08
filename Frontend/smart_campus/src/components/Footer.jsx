import { useTranslation } from "react-i18next";
export default function Footer(){
const { t } = useTranslation();
return(

<footer className="mt-20 py-6 text-center bg-gray-100 dark:bg-slate-900">

<p className="text-gray-600 dark:text-gray-400">
© 2026 Smart Campus Lost & Found System
</p>

</footer>

)

}