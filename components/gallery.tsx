import { CreditCard, Scale } from "lucide-react";

const Gallery = () => {
  return (
    <div className="w-full mt-12">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Gallery</h2>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
            <Scale />
            <span className="text-sm">Legal</span>
          </div>
          <div className="w-px h-4 bg-gray-300 dark:bg-gray-700"></div>
          <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
            <CreditCard/>
            <span className="text-sm">Pricing</span>
          </div>
        </div>
      </div>
    </div>
  )
}


export default Gallery