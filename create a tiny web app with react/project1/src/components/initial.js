import {useRef , useState, useContext} from 'react';
import {MyContext} from '../context';
import { toast } from 'react-toastify';

const Initial = () => {
   const context=useContext(MyContext);
   const textInput =useRef();
   const [showNext,setShowNext]=useState(false);
   // const [showError,setShowError]=useState(false);

   const handleChange=()=>{
      if(textInput.current.value.length>=5){
         setShowNext(true)
      }
      else{
         setShowNext(false)
      }
   }

   const handleSubmit = () => {
      const value = textInput.current.value;

      if (value.length >= 30) {
         // setShowError(true);
         // toast.error("Too long ",{
         //    position:toast.POSITION.TOP_LEFT
         // })
         toast.error('Too long', { position: 'top-left' })

         return false;
      }

      context.question(value);
      context.goTo(1);
   };

   return (
      <div>
         <h1> Ask a Question</h1>
         <input
            className="form-control"
            ref={textInput}
            onChange={handleChange}
            name="question"
            type="text"
            placeholder="Type your question here..."
         />
         {
            showNext &&

         <button  className="btn animate__animated animate__bounce"
         onClick={handleSubmit}>
            submit</button>
         }


      </div>
   );
};

export default Initial;
