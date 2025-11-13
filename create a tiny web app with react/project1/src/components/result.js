import {useContext,useEffect} from 'react';
import {MyContext} from '../context';
import { toast } from 'react-toastify'; 


const Result =() =>{
   const context=useContext(MyContext);

   useEffect(()=>{
      context.result();
      toast.success('Here is your answer!', { position: 'bottom-center' })
   },[])




   return (
      <div>
         your answer is:
         <div className="viewer">
            { context.state.result}
         </div>

         <div className="animate__animated animate__bounceIn animate__delay-1s">
            <hr/>
            <button className="btn" onClick={context.reset}>
               Start
            </button>
            <button className="btn" onClick={context.result}>
               Decide Again
            </button>
         </div>
      </div>


)

}


export default Result;