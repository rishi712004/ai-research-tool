import {useState} from "react";
import Upload from "./components/Upload";
import Result from "./components/Result";

export default function App(){
 const [data,setData]=useState(null);
 return(
  <div className="p-10 space-y-6">
   <h1 className="text-3xl font-bold">AI Earnings Call Analyzer</h1>
   <Upload setData={setData}/>
   <Result data={data}/>
  </div>
 );
}
