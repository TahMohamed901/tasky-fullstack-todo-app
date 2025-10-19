import { Button } from "../ui/button";
import { useAuthStore} from "@/Stores/useAuthStore"
interface NavBarProps {
  isAuth:boolean;
}
const NavBar = ({isAuth}:NavBarProps) => {
  const logout = useAuthStore((state) => state.logout)
  return (
    <div className="flex items-center justify-between p-4 border-b"
    style={{ backgroundColor: "#e7e6ea" }}
    >
      <div><img src="/tasky-logo.jpg" alt="" className="h-14"/></div>
      {isAuth && (
        <Button variant="destructive" onClick={logout}>Logout</Button>
      )}
    </div>
  )
}

export default NavBar