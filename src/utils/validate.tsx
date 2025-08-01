interface Validate{
    email:string,
    password:string
}

export const Checkvalidate = ({email, password}: Validate): string | null => {
    const isEmailvalid =/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)
    const isPasswordvaild = /(?=^.{8,}$)((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/.test(password)

    if(!isEmailvalid)return 'Email ID is not valid'
    if(!isPasswordvaild)return 'Password is not valid'

    return null
}