"use client"
import { ImageIcon, Video, Zap, Sparkles, Edit3, Users, ChevronDown } from "lucide-react"

// tool configs this is here temporarily, probably should move this somewhere else eventually
const tools = [
 {
 icon: ImageIcon,
 title: "Image",
 badge: "New",
 description: "Generate images with custom styles in Flux and Ideogram.",
 buttonText: "Open",
 iconBg: "bg-blue-500"
 },
 {
 icon: Video,
 title: "Video",
 badge: null,
 description: "Generate videos with Haiku, Pika, Runway, Luma, and more.",
 buttonText: "Open",
 iconBg: "bg-orange-500"
 },
 {
 icon: Zap,
 title: "Realtime", 
 badge: null,
 description: "Realtime AI rendering on a canvas. Instant feedback loops.",
 buttonText: "Open",
 iconBg: "bg-blue-400"
 },
 {
 icon: Sparkles,
 title: "Enhancer",
 badge: "New",
 description: "Upscale and enhance images and videos up to 22K.",
 buttonText: "Open",
 iconBg: "bg-black dark:bg-white"
 },
 {
 icon: Edit3,
 title: "Edit",
 badge: "New",
 description: "Add objects, change style, or expand photos and generations.",
 buttonText: "Open",
 iconBg: "bg-purple-500"
 },
 {
 icon: Video,
 title: "Video Lipsync",
 badge: "New",
 description: "Lip sync any video to any audio.",
 buttonText: "Open",
 iconBg: "bg-green-600"
 },
 {
 icon: Users,
 title: "Motion Transfer",
 badge: "New",
 description: "Transfer motion to images and animate characters.",
 buttonText: "Open",
 iconBg: "bg-black dark:bg-white"
 },
 {
 icon: Users,
 title: "Train",
 badge: null,
 description: "Teach Krea to replicate your style, products, or characters.",
 buttonText: "Open",
 iconBg: "bg-gradient-to-r from-purple-500 to-pink-500"
 },
]

const Generate = () => {
  return (
    <div className="w-full">
    {/* header section */}
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Generate</h2>
      <button className="text-blue-500 hover:text-blue-600 hover:bg-gray-100 dark:hover:bg-gray-800 px-3 py-2 rounded-md flex items-center gap-1">
      <ChevronDown className="w-4 h-4" />
      Show all
      </button>
    </div>

    {/* tools grid layout */}
    <div className="grid grid-cols-4 gap-4">
    {tools.map((tool, index) => (
      <div
      key={index}
      className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800"
      >
        <div className="flex items-center gap-3">
        {/* icon container */}
          <div className={`w-10 h-10 rounded-lg ${tool.iconBg} flex items-center justify-center`}>
          <tool.icon
          className={`w-5 h-5 ${tool.iconBg.includes("black") ? "text-white dark:text-black" : "text-white"}`}
          />
          </div>
             <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
              <h3 className="font-medium text-gray-900 dark:text-gray-100">{tool.title}</h3>
              {tool.badge && (
              <span className="px-2 py-0.5 bg-blue-500 text-white text-xs rounded-full">{tool.badge}</span>
              )}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-tight">{tool.description}</p>
            </div>
          </div>
           <button className="ml-4 px-6 py-2 text-sm bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300">
          {tool.buttonText}
          </button>
      </div>
    ))}
    </div>
    </div>
  )
}

export default Generate