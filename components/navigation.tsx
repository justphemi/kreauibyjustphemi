"use client"

import { useTheme } from "next-themes"
import { Home, ImageIcon, Video, Edit3, Folder, Sun, Moon, Bell, HeadsetIcon, WandSparkles, DraftingCompass } from "lucide-react"
import Image from "next/image"

const Navigation = () => {
  const { theme, setTheme } = useTheme()

  return (
    <header className="w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-6">
      <div className="flex items-center justify-between">
        {/* logo */}
        <div className="flex items-center gap-4">
          <Image src={theme == "dark" ? "/kdark.png" : "klight.png"} alt="kreabyjustphemi logo"
            width={25} height={10} />
          

          {/* user dropdown thing */}
          <div className="relative">
            <button
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 px-2 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <div className="w-6 h-6 bg-purple-300 rounded-full flex items-center justify-center text-white text-xs font-medium">
                
              </div>
              <p className="text-sm">benevolentmimblebat</p>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>

        {/* main nav buttons in center */}
        <div className="flex bg-black/5 dark:bg-white/10 items-center gap-3 rounded-2xl p-2">
          <button className="p-2 text-gray-900 bg-white rounded-xl dark:bg-gray-700 p-3 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors">
            <Home className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-600 p-3 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors">
            <ImageIcon className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-600 p-3 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors">
            <Video className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-600 p-3 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors">
            <WandSparkles className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-600 p-3 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors">
            <Edit3 className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-600 p-3 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors">
            <DraftingCompass className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-600 p-3 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors">
            <Folder className="w-5 h-5" />
          </button>
        </div>

        {/* right side stuff */}
        <div className="flex items-center gap-2">
          <button className="px-3 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors flex items-center gap-2">
            <ImageIcon className="w-4 h-4" />
            <span className="text-sm">Gallery</span>
          </button>

          <button className="px-3 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors flex items-center gap-2">
            <HeadsetIcon className="w-4 h-4" />
            <span className="text-sm">Support</span>
          </button>

          <button className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors">
            <Bell className="w-4 h-4" />
          </button>

          {/* theme toggle */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors"
          >
            {theme === "light" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* user avatar */}
          <div className="w-8 h-8 bg-purple-300 rounded-full flex items-center justify-center text-white text-sm font-medium">
            
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navigation