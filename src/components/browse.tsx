import Usenow from "../hooks/usenow"
import { Usepopular } from "../hooks/usepopular"
import { Usetoprate } from "../hooks/usetoprate"
import { Useupcoming } from "../hooks/useupcoming"
import Header from "./header"
import Maincontainer from "./maincontainer"
import Secondarycontainer from "./secondarycontainer"

const Browse = () => {
  Usenow()
  Usepopular()
  Usetoprate()
  Useupcoming()

  return (
    <div>
      <Header/>
          <>
          <Maincontainer/>
          <Secondarycontainer/>
          </>
    </div>
  )
}
export default Browse