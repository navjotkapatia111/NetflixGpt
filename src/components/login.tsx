import { useRef, useState } from "react"
import Header from "./header.tsx"
import { Checkvalidate } from "../utils/validate.tsx"
import {createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth"
import { auth } from "../utils/firebase.tsx"
import { useNavigate } from "react-router"
import { useDispatch } from "react-redux"
import { adduser } from "../utils/slice.tsx"
import { BG_IMG, USER_Avatar } from "../utils/constants.tsx"

const Login = () => {
  const[isSignIn, setisSignIn] = useState(true)
  const[errormessage,seterrormessage] = useState<string | null>(null)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const name = useRef<HTMLInputElement>(null)
  const email = useRef<HTMLInputElement>(null)
  const password = useRef<HTMLInputElement>(null)


  const handlebuttonclick = () => {
    console.log("Button clicked ✅")
    const emailvalue = email.current?.value || "";
    const passwordvalue = password.current?.value || "";
    const message = Checkvalidate({ email: emailvalue, password: passwordvalue });
    seterrormessage(message);
    if(message) return 

    if(!isSignIn){

      createUserWithEmailAndPassword(auth, emailvalue, passwordvalue)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    updateProfile(user, {
      displayName: name.current?.value, photoURL: USER_Avatar
    }).then(() => {
      if(auth.currentUser){
        const {uid,email,displayName,photoURL} = auth.currentUser
        dispatch(adduser({uid:uid,email:email,displayName:displayName,photoURL:photoURL}))
      }else{
        console.error("null value")
        seterrormessage("Something went wrong please try again.")
      }
    }).catch((error) => {
      seterrormessage(error.message)
    });
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    seterrormessage(errorCode+" "+errorMessage)
    // ..
  });
    }
    else{
      signInWithEmailAndPassword(auth, emailvalue, passwordvalue)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    console.log(user)
    navigate('/browse')
    // ...
  })
  .catch((error) => {
    console.log(error.message)
    const errorCode = error.code;
    const errorMessage = error.message;

    seterrormessage(errorCode + " " + errorMessage)
  });
    }
  }
  const  toggleSignInForm = ()=>{
    setisSignIn(!isSignIn)
  }
  return (
    <div className="relative min-h-screen w-full">
      <Header/>
        <img className="absolute top-0 left-0 w-full h-full object-cover z-0" src={BG_IMG} alt="background"
        />
        
      <form onSubmit={(e)=>e.preventDefault()} className="w-3/12 absolute p-12 bg-black bg-opacity-70  top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white rounded-lg ">
        <h1 className="font-bold text-3xl">
          {isSignIn?"Sign In" : "SignUp"}</h1>
          
          {!isSignIn && <input type="text" placeholder="Full Name" className="p-4 my-4 w-full bg-gray-700"/>}
          
        <input ref={email} type="text" placeholder="Your e-mail" className="p-4 my-4 w-full bg-gray-700"/>

        <input ref={password} type="password" placeholder="Your password" className="p-4 my-4 w-full bg-gray-700"/>

        <p className="text-red-500 font-bold text-lg">{errormessage}</p>

        <button className="p-4 my-4 bg-red-700 w-full rounded-lg" onClick={handlebuttonclick}>
        {isSignIn?"Sign In" : "SignUp"}
        </button>
        <p className="py-4 cursor-pointer" onClick={toggleSignInForm}>
        {isSignIn?"New to Netflix? Sign Up Now" : "Already registered? SignIn Now"}
        </p>
      </form>
    </div>
  )
}

export default Login
