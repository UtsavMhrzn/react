import { Navigate, Outlet, useNavigate } from "react-router-dom";

function MainLayout(){
    const links =[
        {name: 'Home2', path:'/Home2'},
        { name: 'Service2', path: '/Service2'}
    ]; 
    const navigate = useNavigate();
    return(
        <div className="flex flex-row">
            <div className="min-h-screen">
                {
                    links.map((link) => (
                        <span onClick={ () => navigate(`${link.path}`)} className="flex flex-col">{link.name}</span>
                    ))
                }
            </div>
            <div className="flex flex-col w-full">
                <div className="flex gap-5 w-full h-max py-3 px-5 bg-gray-800 text-white">
                     {
                    links.map((link) => (
                        <span onClick={ () => navigate(`${link.path}`)}>{link.name}</span>
                    ))
                }
                
                </div>
                <div>
                    <Outlet/>
                </div>
            </div>
        </div>

    )
}
export default MainLayout;