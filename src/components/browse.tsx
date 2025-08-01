import { useSelector } from "react-redux"
import Usenow from "../hooks/usenow"
import { Usepopular } from "../hooks/usepopular"
import { Usetoprate } from "../hooks/usetoprate"
import { Useupcoming } from "../hooks/useupcoming"
import Header from "./header"
import Maincontainer from "./maincontainer"
import Search from "./search"
import Secondarycontainer from "./secondarycontainer"
import type { RootState } from "../utils/appstore"

const Browse = () => {
  const showSearch = useSelector((store:RootState)=>store.gpt.showsearch)
  Usenow()
  Usepopular()
  Usetoprate()
  Useupcoming()

  return (
    <div>
      <Header/>
      {showSearch ? (<Search/>):(
          <>
          <Maincontainer/>
          <Secondarycontainer/>
          </>
        )
      }
    </div>
  )
}
export default Browse