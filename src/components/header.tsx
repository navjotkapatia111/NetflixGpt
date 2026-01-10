import { onAuthStateChanged, signOut } from "firebase/auth"
import {useEffect} from "react"
import { auth } from "../utils/firebase"
import { useNavigate } from "react-router"
import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../utils/appstore"
import { adduser, removeuser } from "../utils/slice"
import { LOGO, Languages } from "../utils/constants"
import { toggleSearch } from "../utils/gptSlice"
import { changeLanguage } from "../utils/configSlice"

const Header = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector((store:RootState)=>store.user)
  const showsearch = useSelector((store:RootState)=>store.gpt.showsearch)
  const handleSignout = ()=>{
    signOut(auth).then(()=>{
      navigate('/')
    }).catch((error)=>{
      navigate('/error',error)
    }) 
  }
  useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const {uid,email,displayName,photoURL
        } = user;
        dispatch(adduser({uid:uid,email:email,displayName:displayName,photoURL:photoURL}))
        navigate("/browse")
      } else {
        dispatch(removeuser())
        navigate("/")
      }
    });
    return ()=>unsubscribe()
  },[])

  const handleClick=()=>{
    dispatch(toggleSearch())
  }

  const handleChange=(e:React.ChangeEvent<HTMLSelectElement>)=>{
    dispatch(changeLanguage(e.target.value))
  }
  return (
    <div className="absolute w-screen px-4 sm:px-6 md:px-8 py-2 bg-gradient-to-b from-black z-10 flex flex-col md:flex-row justify-between items-center">
        <img className="w-32 sm:w-36 md:w-42 h-auto mx-auto md:mx-0 mb-2 md:mb-0" src={LOGO} alt='logo'/>
        {user && (
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:gap-0 p-2"> 
        {showsearch && <select className="p-2 m-1 sm:m-2 bg-gray-200 text-xs sm:text-sm md:text-base rounded" onChange={handleChange}>
          {Languages.map(lan=><option key={lan.identifier} value={lan.identifier}>{lan.name}</option>)}
        </select>}
        <button className="py-2 px-3 sm:px-4 mx-1 sm:mx-2 md:mx-4 my-1 sm:my-2 bg-purple-800 text-white text-xs sm:text-sm md:text-base rounded hover:bg-purple-900 transition-colors" onClick={handleClick}>
          {showsearch?"Home":"Search"}</button>         
            <img className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full" src={user?.photoURL} alt="user icon"/>
          <button onClick={handleSignout} className="font-bold text-white text-xs sm:text-sm md:text-base hover:underline">(SignOut)</button>          
        </div>
        )}
    </div>
  )
}

export default Header