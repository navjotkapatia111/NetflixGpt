import { BG_IMG } from "../utils/constants"
import Gptsearchbar from "./searchbar"
import Suggestions from "./suggestions"
const Search = () => {
  return (
    <div className="relative min-h-screen w-screen">
      <div className="fixed inset-0 w-full h-full -z-10">
        <img src={BG_IMG} alt="background" className="w-full h-full object-cover" />
      </div>
      <div className="">
      <Gptsearchbar/>
      <Suggestions/>
      </div>
      
    </div>
  )
}

export default Search