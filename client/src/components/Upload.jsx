import { useState } from "react";
import { API } from "../api";

export default function Upload({ setData }) {
  const [file,setFile]=useState(null);
  const [loading,setLoading]=useState(false);

  const submit=async()=>{
    if(!file) return;
    const fd=new FormData();
    fd.append("file",file);
    setLoading(true);
    const res=await API.post("/api/upload",fd);
    setData(res.data.data);
    setLoading(false);
  };

  return(
    <div className="p-6 bg-white rounded-xl shadow space-y-4">
      <input type="file" onChange={e=>setFile(e.target.files[0])}/>
      <button onClick={submit} className="bg-blue-600 text-white px-4 py-2 rounded">
        {loading?"Analyzing...":"Run Analysis"}
      </button>
    </div>
  );
}
