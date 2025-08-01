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
    <div className="absolute w-screen px-8 py-2 bg-gradient-to-b from-black z-10 flex flex-col md:flex-row justify-between">
        <img className="w-42 mx-auto md:mx-0" src={LOGO} alt='logo'/>
        {user && (
        <div className="flex p-2"> 
        {showsearch && <select className="p-2 m-2 bg-gray-200" onChange={handleChange}>
          {Languages.map(lan=><option key={lan.identifier} value={lan.identifier}>{lan.name}</option>)}
        </select>}
        <button className="py-2 px-4 mx-4 my-2 bg-purple-800 text-white" onClick={handleClick}>
          {showsearch?"Home":"Search"}</button>         
            <img className="w-12 h-12" src={user?.photoURL} alt="user icon"/>
          <button onClick={handleSignout} className="font-bold text-white">(SignOut)</button>          
        </div>
        )}
    </div>
  )
}

export default Header