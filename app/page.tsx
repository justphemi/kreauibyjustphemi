import Navigation from "@/components/navigation"
import Generate from "@/components/generate"
import Gallery from "@/components/gallery"
import CardsSwipe from "@/components/cards-swipe"


export default function Home() {
  return (
    <div className="dark:bg-gray-950 bg-white min-h-screen">

      <Navigation />

      <main className="px-6 py-8">

        <div className="mb-12">
          
           <CardsSwipe />
        
        </div>

        <Generate />

        <Gallery />

      </main>
    
    </div>
  )
}
