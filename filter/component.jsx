import { useState } from "react"
import { data } from "./data"
export default function Component() {
    var [info, setInfo] = useState(data)
    var [search,setSearch]=useState("")
    return (
        <>
        <div className="row">
            <div className="col-2 offset-3"><h1>Search</h1></div>
            <div className="col-4">
                <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} className="form-control mt-2" />
            </div>
        </div>
        <hr/>
            <div className="row">
                <div className="col-8 mx-auto">
                    <table className="table table-striped table-hover">
                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Email</th>
                                <th>Gender</th>
                                <th>IP Address</th>
                            </tr>
                        </thead>
                        <tbody>
                            {info.filter((temp)=>
                            temp.first_name.toLowerCase().includes(search)
                            || temp.last_name.toLowerCase().includes(search)
                            || temp.email.toLowerCase().includes(search)
                            || temp.gender.toLowerCase().includes(search)
                            || temp.ip_address.toLowerCase().includes(search)
                            ).map((item, index) => <tr>
                                <td>{item.id}</td>
                                <td>{item.first_name}</td>
                                <td>{item.last_name}</td>
                                <td>{item.email}</td>
                                <td>{item.gender}</td>
                                <td>{item.ip_address}</td>
                            </tr>)}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}