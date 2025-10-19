import LoginForm from '@/Components/Forms/LoginForm'
import { useEffect } from 'react'
import { useNavigate } from "react-router-dom"
import { useAuthStore } from "@/Stores/useAuthStore"
import NavBar from '@/Components/NavBar/NavBar'
const Login = () => {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
    const navigate = useNavigate()

    useEffect(()=>{
        if (isAuthenticated) navigate("/")
    })
    
return (
    <div className='h-screen '>
        <NavBar isAuth={isAuthenticated}/>
        <div className='flex justify-center mx-50 mt-20 bg-[#eae7e8] p-10 rounded-2xl'>
            <div className='w-1/2'>
                <LoginForm/>
            </div>
            <div className="w-1/2 ">
            <img src="/tasky-cover.png" alt="" />
            </div>
        </div>
        
    </div>
)
}

export default Login