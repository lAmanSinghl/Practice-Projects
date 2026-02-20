import React from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { useRef, useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordref = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])
    const [editId, setEditId] = useState(null);

    const getPassword = async () => {
        let req = await fetch("http://localhost:3000/")
        let password = await req.json()
        setpasswordArray((password))
        console.log(password)

    }


    useEffect(() => {
        getPassword()

    }, [])

    const copyText = (text) => {
        toast(text + " is copied")
        navigator.clipboard.writeText(text)
    }

    const showPassword = () => {

        if (ref.current.src.includes("icons/eye.png")) {
            ref.current.src = "icons/eyecross.png"
            passwordref.current.type = "password"
        } else {
            ref.current.src = "icons/eye.png"
            passwordref.current.type = "text"
        }
    }
    const savePassword = async () => {
  if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {

    let passwordToSave;

    if (editId) {
      // editing existing password
      passwordToSave = { ...form, id: editId };

      await fetch(`http://localhost:3000/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(passwordToSave)
      });

      setEditId(null);
    } else {
      // new password
      passwordToSave = { ...form, id: uuidv4() };

      await fetch("http://localhost:3000/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(passwordToSave)
      });
    }

    setpasswordArray([...passwordArray, passwordToSave]);
    setform({ site: "", username: "", password: "" });
    toast("Password Saved");

  } else {
    toast("Enter valid Password details");
  }
};


    const deletePassword = async (id) => {
  console.log("deleting password with uid:" + id);

  await fetch(`http://localhost:3000/${id}`, {
    method: "DELETE"
  });

  setpasswordArray(passwordArray.filter(item => item.id !== id));
  toast("Password deleted");
};

    const editPassword = (id) => {
  console.log("editing password with uid:" + id);

  const selected = passwordArray.find(item => item.id === id);

  setform(selected);
  setEditId(id);

  // remove from UI temporarily
  setpasswordArray(passwordArray.filter(item => item.id !== id));
};

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }
    return (
        <>
            <ToastContainer />

            <div className="mycontainer  min-h-[83.7vh]">
                <h1 className='text-3xl font-bold text-center'><span className="text-green-500">&lt;</span>
                    Password
                    <span className="text-green-500">Manager/&gt;</span></h1>
                <p className='text-green-900 text-center'>Your own Password Manager</p>
                <div className=" flex  flex-col  items-center p-4 gap-3">
                    <input value={form.site} onChange={handleChange} placeholder="Enter Website Name" className="bg-white rounded-full border-green-500 border w-full p-4 py-1" type="text" name="site" id="site" />
                    <div className="flex md:flex-row flex-col w-full md:gap-8 gap-3">
                        <input value={form.username} onChange={handleChange} placeholder="Enter Username" className="bg-white rounded-full border-green-500 border w-full p-4 py-1" type="text" name="username" id="username" />
                        <div className='relative'>

                            <input ref={passwordref} value={form.password} onChange={handleChange} placeholder='Enter Password' className="bg-white rounded-full border-green-500 border w-full p-4 py-1 " type="password" name="password" id="password" />
                            <span className='absolute right-2 top-[5.7px] cursor-pointer items-center' onClick={showPassword}  ><img ref={ref} width={25} src="icons/eyecross.png" alt="" /></span>
                        </div>

                    </div>

                    <button onClick={savePassword} className='flex justify-center items-center rounded-xl border-3 w-fit p-1 border-green-700 text-green-500 font-semibold gap-2 px-2 cursor-pointer'> <lord-icon
                        src="https://cdn.lordicon.com/efxgwrkc.json"
                        trigger="hover"
                        colors="primary:#66ee78">
                    </lord-icon>Add Password</button>
                </div>
                <div className="passwords m-2">
                    <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>
                    {passwordArray.length === 0 && <div>No Passwords to show</div>}
                    {passwordArray.length != 0 && <table className="table-auto w-full overflow-hidden rounded-md mb-10 ">
                        <thead className='bg-green-700 text-white'>
                            <tr >
                                <th className='py-2'>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2'>Password</th>
                                <th className='py-2'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-100'>
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className='py-2 border-white border text-center '>
                                        <div className='flex justify-center items-center '>

                                            <a href={item.site} target='_blank' className='max-w-[10vw] truncate'>{item.site}</a>
                                            <lord-icon className="lordiconcopy size-7 cursor-pointer" onClick={() => { copyText(item.site) }}
                                                style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                src="https://cdn.lordicon.com/iykgtsbt.json"
                                                trigger="hover" >
                                            </lord-icon>
                                        </div></td>
                                    <td className='py-2 border-white border text-center '>
                                        <div className='flex justify-center items-center'>
                                            <span>{item.username}</span><lord-icon className="lordiconcopy size-7 cursor-pointer" onClick={() => { copyText(item.username) }}
                                                style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                src="https://cdn.lordicon.com/iykgtsbt.json"
                                                trigger="hover" >
                                            </lord-icon></div></td>
                                    <td className='py-2 border-white border text-center  '><div className="flex justify-center items-center"><span>{item.password}</span><lord-icon className="lordiconcopy size-7 cursor-pointer" onClick={() => { copyText(item.password) }}
                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                        trigger="hover" >
                                    </lord-icon></div></td>
                                    <td className='py-2 border-white border text-center  '>
                                        <span className='cursor-pointer mx-1' onClick={() => { editPassword(item.id) }}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/gwlusjdu.json"
                                                trigger="hover"
                                                style={{ "width": "25px", "height": "25px" }}>
                                            </lord-icon>
                                        </span>
                                        <span className='cursor-pointer mx-1' onClick={() => { deletePassword(item.id) }}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/skkahier.json"
                                                trigger="hover"
                                                style={{ "width": "25px", "height": "25px" }}>
                                            </lord-icon>
                                        </span>
                                    </td>
                                </tr>
                            })}

                        </tbody>
                    </table>
                    }
                </div>
            </div>
        </>
    )
}

export default Manager