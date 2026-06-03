import { Icon } from "@iconify/react";
function List({icon,color,title,items}){
    return(
        <div className="flex flex-col ">
        <div className="bg-(--l1) rounded px-5 py-4 md:w-58 mb-4 flex items-center gap-4">
            <Icon icon={icon} color={color} width="20" height="20" className="sm:w-6 sm:h-6"/>
            <h4 className="font-bold flex-1">{title}</h4>
        </div>
        <ul className="text-(--txt1)">
            {items.map((item, index) => (
                <li key={index} className="mb-2">
                    <div className="bg(--l2) rounded-full inline-flex p-0.5 mr-2">
                        <Icon icon="charm:tick" color={color} width="12" height="12" className="sm:w-4 sm:h-4"/>
                    </div>
                    {item}
                </li>
            ))}
        </ul>
        </div>
    )
}
export default List;