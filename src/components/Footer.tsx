import {resources,plaformLinks,CommunityLinks} from "../constants"

const Footer = () =>{
    return(
     <footer className="mt-20 border-t py-10 border-neutral-700">
        <div className="flex flex-wrap items-center justify-between">
            <div className=" sm:flex-col">
                <h3 className="text-md font-semibold mb-4">Resources</h3>
                <ul className="space-y-2 ">
                    {resources.map((link,index)=>(
                        <li key={index}>
                            <a className="text-neutral-300 hover:text-white "
                             href={link.href}
                             >
                            {link.text}</a>
                        </li>
                    ))}
                </ul>
            </div>
             <div  className=" sm:flex-col">
                <h3 className="text-md font-semibold mb-4">Platform</h3>
                <ul className="space-y-2 ">
                    {plaformLinks.map((link,index)=>(
                        <li key={index}>
                            <a className="text-neutral-300 hover:text-white "
                             href={link.href}
                             >
                            {link.text}</a>
                        </li>
                    ))}
                </ul>
            </div>
             <div  className=" sm:flex-col">
                <h3 className="text-md font-semibold mb-4">Community</h3>
                <ul className="space-y-2 ">
                    {CommunityLinks.map((link,index)=>(
                        <li key={index}>
                            <a className="text-neutral-300 hover:text-white "
                             href={link.href}
                             >
                            {link.text}</a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
     </footer>
    )
}
export default Footer ;